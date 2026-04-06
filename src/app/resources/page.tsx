// Created: 2026-04-06
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Resource, CATEGORY_LABELS } from '@/lib/types';

const CATEGORIES = [
  { key: 'all' as const, label: '전체' },
  { key: 'policy' as const, label: '정책·제도' },
  { key: 'research' as const, label: '논문·연구' },
  { key: 'news' as const, label: '뉴스·기사' },
  { key: 'report' as const, label: '보고서' },
  { key: 'other' as const, label: '기타' },
];

export default function ResourcesPage() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchResources() {
      setLoading(true);

      let query = supabase
        .from('resources')
        .select('*')
        .order('created_at', { ascending: false });

      if (category !== 'all') {
        query = query.eq('category', category);
      }

      if (search.trim()) {
        query = query.ilike('title', `%${search.trim()}%`);
      }

      const { data } = await query;
      setResources(data ?? []);
      setLoading(false);
    }

    fetchResources();
  }, [category, search]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">자료 목록</h1>
        <Link
          href="/resources/new"
          className="px-4 py-2 bg-teal-600 text-white text-sm rounded-lg font-medium hover:bg-teal-700 transition-colors"
        >
          + 자료 등록
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="제목으로 검색..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        />
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setCategory(cat.key)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              category === cat.key
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Resource List */}
      {loading ? (
        <p className="text-gray-400 text-center py-16">불러오는 중...</p>
      ) : resources.length === 0 ? (
        <p className="text-gray-400 text-center py-16">
          조건에 맞는 자료가 없습니다.
        </p>
      ) : (
        <div className="grid gap-4">
          {resources.map((r) => (
            <Link
              key={r.id}
              href={`/resources/${r.id}`}
              className="block bg-white rounded-lg border border-gray-200 p-5 hover:border-teal-400 hover:shadow-md transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-teal-100 text-teal-800">
                      {CATEGORY_LABELS[r.category]}
                    </span>
                    {r.type && (
                      <span className="text-xs text-gray-400">{r.type}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900">{r.title}</h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                    {r.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-gray-400">{r.author_name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(r.created_at).toLocaleDateString('ko-KR')}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

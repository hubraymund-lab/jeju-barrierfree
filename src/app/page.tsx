// Created: 2026-04-06
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Resource, CATEGORY_LABELS } from '@/lib/types';

export default function HomePage() {
  const [resourceCount, setResourceCount] = useState<number>(0);
  const [commentCount, setCommentCount] = useState<number>(0);
  const [postCount, setPostCount] = useState<number>(0);
  const [recentResources, setRecentResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [
        { count: rCount },
        { count: cCount },
        { count: pCount },
        { data: recent },
      ] = await Promise.all([
        supabase.from('resources').select('*', { count: 'exact', head: true }),
        supabase.from('comments').select('*', { count: 'exact', head: true }),
        supabase.from('posts').select('*', { count: 'exact', head: true }),
        supabase
          .from('resources')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(5),
      ]);

      setResourceCount(rCount ?? 0);
      setCommentCount(cCount ?? 0);
      setPostCount(pCount ?? 0);
      setRecentResources(recent ?? []);
      setLoading(false);
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Hero */}
      <section className="text-center py-16">
        <h1 className="text-4xl font-bold text-teal-800 mb-4">
          제주 무장애 관광 플랫폼
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          누구나 제주를 즐길 수 있도록 — 무장애 관광 정책, 연구, 뉴스를 한곳에 모아
          <br />
          정보를 나누고 더 나은 여행 환경을 함께 만들어 갑니다.
        </p>
        <div className="flex justify-center gap-4 mt-8">
          <Link
            href="/resources"
            className="px-6 py-3 bg-teal-600 text-white rounded-lg font-medium hover:bg-teal-700 transition-colors"
          >
            자료 둘러보기
          </Link>
          <Link
            href="/resources/new"
            className="px-6 py-3 border border-teal-600 text-teal-700 rounded-lg font-medium hover:bg-teal-50 transition-colors"
          >
            자료 등록하기
          </Link>
          <Link
            href="/discuss"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            토론 참여
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
        {[
          { label: '자료 수', value: resourceCount, color: 'text-teal-700' },
          { label: '댓글 수', value: commentCount, color: 'text-emerald-700' },
          { label: '토론 수', value: postCount, color: 'text-cyan-700' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-200 p-6 text-center shadow-sm"
          >
            <p className={`text-3xl font-bold ${stat.color}`}>
              {loading ? '—' : stat.value.toLocaleString()}
            </p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Recent Resources */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">최근 등록 자료</h2>
          <Link
            href="/resources"
            className="text-sm text-teal-600 hover:text-teal-800 font-medium"
          >
            전체 보기 →
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-400 text-center py-12">불러오는 중...</p>
        ) : recentResources.length === 0 ? (
          <p className="text-gray-400 text-center py-12">
            아직 등록된 자료가 없습니다.
          </p>
        ) : (
          <div className="grid gap-4">
            {recentResources.map((r) => (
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
                      <span className="text-xs text-gray-400">
                        {new Date(r.created_at).toLocaleDateString('ko-KR')}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 truncate">
                      {r.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-1">
                      {r.description}
                    </p>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">
                    {r.author_name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

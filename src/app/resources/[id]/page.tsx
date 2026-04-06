// Created: 2026-04-06
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Resource, Comment, CATEGORY_LABELS } from '@/lib/types';

export default function ResourceDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [resource, setResource] = useState<Resource | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  const [authorName, setAuthorName] = useState('익명');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const [{ data: res }, { data: cmts }] = await Promise.all([
        supabase.from('resources').select('*').eq('id', id).single(),
        supabase
          .from('comments')
          .select('*')
          .eq('resource_id', id)
          .order('created_at', { ascending: true }),
      ]);

      setResource(res);
      setComments(cmts ?? []);
      setLoading(false);
    }

    if (id) fetchData();
  }, [id]);

  async function handleSubmitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!content.trim()) return;

    setSubmitting(true);
    const { data: newComment } = await supabase
      .from('comments')
      .insert({
        resource_id: Number(id),
        author_name: authorName.trim() || '익명',
        content: content.trim(),
      })
      .select()
      .single();

    if (newComment) {
      setComments((prev) => [...prev, newComment]);
    }
    setContent('');
    setSubmitting(false);
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-gray-400">
        불러오는 중...
      </div>
    );
  }

  if (!resource) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">자료를 찾을 수 없습니다.</p>
        <Link href="/resources" className="text-teal-600 hover:text-teal-800 font-medium">
          ← 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Back */}
      <Link
        href="/resources"
        className="inline-flex items-center text-sm text-gray-500 hover:text-teal-700 mb-6 transition-colors"
      >
        ← 자료 목록
      </Link>

      {/* Resource Detail */}
      <article className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-teal-100 text-teal-800">
            {CATEGORY_LABELS[resource.category]}
          </span>
          {resource.type && (
            <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
              {resource.type}
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          {resource.title}
        </h1>

        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-6">
          {resource.description}
        </p>

        {resource.url && (
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-4 py-2 bg-teal-50 text-teal-700 rounded-lg text-sm font-medium hover:bg-teal-100 transition-colors mb-6"
          >
            🔗 원문 링크 열기
          </a>
        )}

        <div className="flex items-center justify-between text-sm text-gray-400 pt-4 border-t border-gray-100">
          <span>작성자: {resource.author_name}</span>
          <span>
            {new Date(resource.created_at).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </article>

      {/* Comments Section */}
      <section className="mt-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">
          댓글 ({comments.length})
        </h2>

        {/* Comment List */}
        {comments.length === 0 ? (
          <p className="text-sm text-gray-400 mb-6">
            아직 댓글이 없습니다. 첫 댓글을 남겨보세요!
          </p>
        ) : (
          <div className="space-y-4 mb-8">
            {comments.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-lg border border-gray-200 p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    {c.author_name}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(c.created_at).toLocaleDateString('ko-KR', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">
                  {c.content}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Comment Form */}
        <form
          onSubmit={handleSubmitComment}
          className="bg-gray-50 rounded-xl border border-gray-200 p-5"
        >
          <h3 className="text-sm font-semibold text-gray-700 mb-3">
            댓글 작성
          </h3>
          <div className="mb-3">
            <label className="block text-xs text-gray-500 mb-1">이름</label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="익명"
              className="w-full sm:w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <div className="mb-3">
            <label className="block text-xs text-gray-500 mb-1">내용</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="댓글을 입력하세요..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            disabled={submitting || !content.trim()}
            className="px-5 py-2 bg-teal-600 text-white text-sm rounded-lg font-medium hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? '등록 중...' : '댓글 등록'}
          </button>
        </form>
      </section>
    </div>
  );
}

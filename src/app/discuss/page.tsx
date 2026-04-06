// Created: 2026-04-06
'use client';

import { useEffect, useState, FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { Post } from '@/lib/types';

export default function DiscussPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchPosts() {
    const { data } = await supabase
      .from('posts')
      .select('*')
      .order('created_at', { ascending: false });
    setPosts(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const { error: insertError } = await supabase.from('posts').insert({
      title,
      author_name: authorName || '익명',
      content,
    });

    if (insertError) {
      setError('글 등록에 실패했습니다: ' + insertError.message);
      setSubmitting(false);
      return;
    }

    setTitle('');
    setAuthorName('');
    setContent('');
    setShowForm(false);
    setSubmitting(false);
    await fetchPosts();
  }

  function toggleExpand(id: number) {
    setExpandedId(expandedId === id ? null : id);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-teal-800">자유 토론 게시판</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors"
        >
          {showForm ? '닫기' : '새 글 쓰기'}
        </button>
      </div>

      {/* Inline form */}
      {showForm && (
        <div className="mb-8 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">새 글 작성</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="post-title" className="block text-sm font-medium text-gray-700 mb-1">
                제목 <span className="text-red-500">*</span>
              </label>
              <input
                id="post-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                placeholder="글 제목을 입력하세요"
              />
            </div>

            <div>
              <label htmlFor="post-author" className="block text-sm font-medium text-gray-700 mb-1">
                작성자
              </label>
              <input
                id="post-author"
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
                placeholder="익명"
              />
            </div>

            <div>
              <label htmlFor="post-content" className="block text-sm font-medium text-gray-700 mb-1">
                내용 <span className="text-red-500">*</span>
              </label>
              <textarea
                id="post-content"
                required
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none resize-y"
                placeholder="자유롭게 의견을 작성해 주세요"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? '등록 중...' : '글 등록'}
            </button>
          </form>
        </div>
      )}

      {/* Post list */}
      {loading ? (
        <p className="text-gray-400 text-center py-12">불러오는 중...</p>
      ) : posts.length === 0 ? (
        <p className="text-gray-400 text-center py-12">아직 작성된 글이 없습니다.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => {
            const isExpanded = expandedId === post.id;
            const preview =
              post.content.length > 200
                ? post.content.slice(0, 200) + '...'
                : post.content;

            return (
              <article
                key={post.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
              >
                <button
                  onClick={() => toggleExpand(post.id)}
                  className="w-full text-left"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semibold text-gray-900 hover:text-teal-700 transition-colors">
                      {post.title}
                    </h3>
                    <span className="text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
                      {isExpanded ? '접기' : '펼치기'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span>{post.author_name}</span>
                    <span>·</span>
                    <span>{new Date(post.created_at).toLocaleDateString('ko-KR')}</span>
                  </div>
                </button>

                <div className="mt-3 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {isExpanded ? post.content : preview}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

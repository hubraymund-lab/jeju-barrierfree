// Created: 2026-04-07
import { headers } from 'next/headers';
import { supabase } from '@/lib/supabase';
import { fetchGoogleNews } from '@/lib/ingest/google-news';
import { fetchSemanticScholar } from '@/lib/ingest/semantic-scholar';
import { generateDailySummary } from '@/lib/ingest/summarize';
import type { ResourceInput } from '@/lib/ingest/types';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function filterNew(items: ResourceInput[]): Promise<{ inserted: ResourceInput[]; skipped: number }> {
  if (items.length === 0) return { inserted: [], skipped: 0 };
  const urls = items.map((i) => i.url);
  const { data: existing } = await supabase
    .from('resources')
    .select('url')
    .in('url', urls);
  const existingSet = new Set((existing ?? []).map((r: { url: string }) => r.url));
  const fresh = items.filter((i) => !existingSet.has(i.url));
  return { inserted: fresh, skipped: items.length - fresh.length };
}

function kstDateString(date: Date = new Date()): string {
  return new Date(date.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

function kstDateTimeString(date: Date = new Date()): string {
  const iso = new Date(date.getTime() + 9 * 3600 * 1000).toISOString();
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} KST`;
}

type SummaryResult =
  | { created: true; title: string }
  | { created: false; title: string }
  | { created: 'skipped'; title: string }
  | { created: false; error: string };

async function buildAndSaveDailySummary(newsItems: ResourceInput[]): Promise<SummaryResult> {
  const title = `일일 요약 - ${kstDateString()}`;

  // Dedupe: skip if a post with this title already exists
  const { data: existing } = await supabase
    .from('posts')
    .select('id')
    .eq('title', title)
    .limit(1);
  if (existing && existing.length > 0) {
    return { created: 'skipped', title };
  }

  const summary = await generateDailySummary(newsItems);

  const topicsMd = summary.keyTopics.map((t) => `- ${t}`).join('\n');
  const newsMd = newsItems
    .map((n) => `- [${n.title}](${n.url})`)
    .join('\n');

  const content = `> 🔑 **오늘의 핵심**
>
> **${summary.highlight}**

## 📰 오늘의 무장애 관광 뉴스 요약

${summary.summary}

## 🏷️ 주요 토픽

${topicsMd}

---

## 📎 오늘 수집된 뉴스

${newsMd}

---

_자동 생성: Claude Sonnet 4.6 / ${kstDateTimeString()}_
`;

  const { error } = await supabase.from('posts').insert({
    title,
    author_name: '자동수집/일일요약',
    content,
  });

  if (error) {
    return { created: false, error: error.message };
  }

  return { created: true, title };
}

export async function GET() {
  const h = await headers();
  const auth = h.get('authorization');
  const expected = `Bearer ${process.env.CRON_SECRET}`;
  if (!process.env.CRON_SECRET || auth !== expected) {
    return Response.json({ ok: false, error: 'unauthorized' }, { status: 401 });
  }

  const [news, papers] = await Promise.all([fetchGoogleNews(), fetchSemanticScholar()]);
  const [newsFiltered, papersFiltered] = await Promise.all([filterNew(news), filterNew(papers)]);

  const toInsert = [...newsFiltered.inserted, ...papersFiltered.inserted];
  if (toInsert.length > 0) {
    const { error } = await supabase.from('resources').insert(toInsert);
    if (error) {
      return Response.json({ ok: false, error: error.message }, { status: 500 });
    }
  }

  // Summary is based on ALL of today's fetched news (not only newly inserted).
  // Title-based dedupe inside buildAndSaveDailySummary prevents duplicate summaries per day.
  let summaryResult: SummaryResult | null = null;
  if (news.length > 0) {
    try {
      summaryResult = await buildAndSaveDailySummary(news);
    } catch (e) {
      console.error('[cron/ingest] daily summary failed', e);
      summaryResult = {
        created: false,
        error: e instanceof Error ? e.message : String(e),
      };
    }
  }

  return Response.json({
    ok: true,
    inserted: { news: newsFiltered.inserted.length, papers: papersFiltered.inserted.length },
    skipped: { news: newsFiltered.skipped, papers: papersFiltered.skipped },
    summary: summaryResult,
  });
}

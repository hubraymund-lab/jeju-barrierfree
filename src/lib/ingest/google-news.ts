// Created: 2026-04-07
import type { ResourceInput } from './types';

const KEYWORDS = ['무장애 관광', '배리어프리 여행', '장애인 관광'];

function stripCdata(s: string): string {
  return s.replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function stripHtml(s: string): string {
  return s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function extractTag(itemXml: string, tag: string): string {
  const re = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`);
  const m = itemXml.match(re);
  if (!m) return '';
  return decodeEntities(stripCdata(m[1]));
}

type ParsedItem = ResourceInput & { pubDate: number };

async function fetchKeyword(keyword: string): Promise<ParsedItem[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(keyword)}&hl=ko&gl=KR&ceid=KR:ko`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const xml = await res.text();
  const items: ParsedItem[] = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match: RegExpExecArray | null;
  while ((match = itemRegex.exec(xml)) !== null) {
    const inner = match[1];
    const title = extractTag(inner, 'title');
    const link = extractTag(inner, 'link');
    const pubDate = extractTag(inner, 'pubDate');
    const description = extractTag(inner, 'description');
    if (!title || !link) continue;
    const cleanDesc = stripHtml(description).slice(0, 200);
    const ts = pubDate ? Date.parse(pubDate) : 0;
    items.push({
      title,
      category: 'news',
      type: '뉴스',
      description: cleanDesc,
      url: link,
      author_name: '자동수집/GoogleNews',
      pubDate: isNaN(ts) ? 0 : ts,
    });
  }
  return items;
}

export async function fetchGoogleNews(): Promise<ResourceInput[]> {
  const results = await Promise.all(KEYWORDS.map(fetchKeyword));
  const merged = results.flat();
  const seen = new Set<string>();
  const deduped: ParsedItem[] = [];
  for (const item of merged) {
    if (seen.has(item.url)) continue;
    seen.add(item.url);
    deduped.push(item);
  }
  deduped.sort((a, b) => b.pubDate - a.pubDate);
  return deduped.slice(0, 10).map(({ pubDate: _pubDate, ...rest }) => rest);
}

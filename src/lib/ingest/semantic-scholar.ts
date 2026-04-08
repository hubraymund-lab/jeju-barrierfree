// Created: 2026-04-07
import type { ResourceInput } from './types';

type SemanticScholarPaper = {
  paperId: string;
  title: string | null;
  abstract: string | null;
  url: string | null;
  authors?: { name: string }[] | null;
  year?: number | null;
};

type SemanticScholarResponse = {
  data?: SemanticScholarPaper[];
};

export async function fetchSemanticScholar(): Promise<ResourceInput[]> {
  const url =
    'https://api.semanticscholar.org/graph/v1/paper/search?query=accessible+tourism&limit=10&fields=title,abstract,url,authors,year,externalIds';
  const res = await fetch(url);
  if (!res.ok) return [];
  const json = (await res.json()) as SemanticScholarResponse;
  const papers = json.data ?? [];
  const out: ResourceInput[] = [];
  for (const p of papers) {
    if (!p.title) continue;
    const finalUrl = p.url ?? `https://www.semanticscholar.org/paper/${p.paperId}`;
    const description = p.abstract ? p.abstract.slice(0, 300) : '';
    out.push({
      title: p.title,
      category: 'paper',
      type: '학술논문',
      description,
      url: finalUrl,
      author_name: '자동수집/SemanticScholar',
    });
  }
  return out.slice(0, 10);
}

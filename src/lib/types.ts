// Created: 2026-04-06

export interface Resource {
  id: number;
  title: string;
  category: 'policy' | 'research' | 'news' | 'report' | 'other';
  type: string;
  description: string;
  url: string | null;
  author_name: string;
  created_at: string;
}

export interface Comment {
  id: number;
  resource_id: number;
  author_name: string;
  content: string;
  created_at: string;
}

export interface Post {
  id: number;
  title: string;
  author_name: string;
  content: string;
  created_at: string;
}

export const CATEGORY_LABELS: Record<Resource['category'], string> = {
  policy: '정책·제도',
  research: '논문·연구',
  news: '뉴스·기사',
  report: '보고서',
  other: '기타',
};

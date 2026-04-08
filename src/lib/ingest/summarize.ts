// Created: 2026-04-07
import { generateText, Output } from 'ai';
import { z } from 'zod';
import type { ResourceInput } from './types';

export type DailySummary = {
  highlight: string;
  summary: string;
  keyTopics: string[];
};

const summarySchema = z.object({
  highlight: z
    .string()
    .describe(
      '오늘의 가장 중요한 핵심 내용을 1~2문장으로. 독자가 단 하나만 읽는다면 봐야 할 내용.',
    ),
  summary: z
    .string()
    .describe('전체 동향을 설명하는 3~5문단의 한국어 요약. 문단은 빈 줄로 구분.'),
  keyTopics: z
    .array(z.string())
    .min(3)
    .max(5)
    .describe('주요 토픽 키워드 3~5개. 각 항목은 1~2 단어.'),
});

export async function generateDailySummary(
  newsItems: ResourceInput[],
): Promise<DailySummary> {
  if (newsItems.length === 0) {
    return {
      highlight: '오늘은 새로 수집된 뉴스가 없습니다.',
      summary: '',
      keyTopics: [],
    };
  }

  const newsList = newsItems
    .map((n, i) => `${i + 1}. ${n.title}\n   ${n.description}`)
    .join('\n\n');

  const system =
    '당신은 한국 무장애 관광 분야를 전문으로 하는 뉴스 분석가입니다. 오늘 수집된 관련 뉴스를 분석해 한국어로 간결한 일일 요약 보고서를 작성하세요.';

  const prompt = `다음은 오늘 수집된 무장애 관광 관련 뉴스입니다.\n\n${newsList}\n\n위 뉴스들을 바탕으로 다음 세 가지 항목을 작성해 주세요:\n- highlight: 가장 중요한 1~2문장 (오늘의 핵심)\n- summary: 전체 동향을 설명하는 3~5문단 한국어 요약\n- keyTopics: 주요 토픽 키워드 3~5개 (각 1~2 단어)`;

  const { output } = await generateText({
    model: 'anthropic/claude-sonnet-4.6',
    system,
    prompt,
    output: Output.object({
      name: 'DailySummary',
      description: '한국 무장애 관광 일일 뉴스 요약',
      schema: summarySchema,
    }),
  });

  return output;
}

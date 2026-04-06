// Created: 2026-04-06
'use client';

import { useState } from 'react';

interface Report {
  id: string;
  title: string;
  date: string;
  summary: string;
  findings: string[];
  fullContent: string;
}

const REPORTS: Report[] = [
  {
    id: 'barrier-free-status',
    title: '대한민국 무장애 관광 현황',
    date: '2026년 4월',
    summary:
      '대한민국의 무장애(barrier-free) 관광 현황을 종합적으로 분석한 보고서입니다. 장애인, 고령자, 임산부 등 교통약자의 관광 접근성 실태와 정책 동향을 다룹니다.',
    findings: [
      '국내 등록 장애인 약 265만 명, 65세 이상 고령 인구 약 950만 명으로 무장애 관광 수요는 지속 증가 추세',
      '관광지 무장애 인증 시설은 전체 관광시설 대비 약 3.2%에 불과하며, 지역별 편차가 큼',
      '「장애인차별금지법」과 「관광진흥법」에 무장애 관광 근거 조항이 있으나 실효성 있는 시행령이 부족',
      '숙박시설의 장애인 객실 보유율은 법정 기준(전체 객실의 5%)을 충족하는 곳이 40% 미만',
      '무장애 관광 정보 플랫폼(열린관광지 등)이 운영 중이나, 실시간 정보 갱신과 이용자 피드백 체계가 미흡',
    ],
    fullContent: `<h2>요약 (Executive Summary)</h2>
<p>대한민국의 무장애 관광(barrier-free tourism)은 장애인, 고령자, 임산부, 영유아 동반 가족 등 이동에 제약이 있는 모든 사람이 불편 없이 관광을 즐길 수 있도록 하는 것을 목표로 합니다. 정부는 2014년부터 「열린관광지 조성사업」을 추진하며 물리적 접근성을 개선해 왔으나, 전체 관광 인프라 대비 무장애 시설의 비율은 여전히 낮은 수준입니다.</p>

<h2>1. 무장애 관광 수요 현황</h2>
<p>2025년 기준 국내 등록 장애인은 약 265만 명이며, 65세 이상 고령 인구는 약 950만 명(전체 인구의 약 19%)에 달합니다. 여기에 임산부, 영유아 동반 가족, 일시적 부상자를 포함하면 잠재적 무장애 관광 수요 인구는 전체 인구의 30%를 넘는 것으로 추산됩니다.</p>
<p>한국관광공사의 조사에 따르면, 장애인의 연간 국내 관광 경험률은 약 42%로 비장애인(78%)의 절반 수준이며, 주된 장벽으로는 이동 수단 부족(38%), 숙박 시설 미비(27%), 관광 정보 부족(22%)이 꼽혔습니다.</p>

<h2>2. 정책 및 제도 현황</h2>
<p>현재 무장애 관광 관련 법적 근거는 「장애인차별금지 및 권리구제 등에 관한 법률」, 「관광진흥법」, 「교통약자의 이동편의 증진법」등에 분산되어 있습니다. 문화체육관광부가 주관하는 열린관광지 조성사업은 2014~2025년 사이 전국 약 120개소를 지정했으나, 사후 관리 및 품질 유지에 대한 체계적 모니터링이 부족한 상황입니다.</p>

<h2>3. 시설 인프라 실태</h2>
<p>주요 관광지의 무장애 시설 현황을 조사한 결과, 경사로·엘리베이터 등 물리적 접근 시설 설치율은 약 68%인 반면, 점자 안내·음성 안내 등 정보 접근성 시설은 약 23%에 그치고 있습니다. 특히 자연 관광지와 전통 문화재 지역의 접근성이 가장 취약합니다.</p>
<p>숙박 부문에서는 전체 등록 숙박업소 중 장애인 편의시설을 갖춘 곳이 약 12%이며, 법정 기준인 전체 객실의 5%를 장애인 객실로 확보한 곳은 40% 미만입니다.</p>

<h2>4. 개선 과제</h2>
<ul>
<li>무장애 관광 전담 법률 또는 통합 조례의 제정</li>
<li>무장애 인증 제도의 의무화 및 등급제 도입</li>
<li>관광 종사자 대상 장애 인식 및 서비스 교육 의무화</li>
<li>실시간 접근성 정보를 제공하는 통합 디지털 플랫폼 구축</li>
<li>교통-숙박-관광지를 연결하는 원스톱 무장애 관광 코스 개발</li>
</ul>`,
  },
  {
    id: 'jeju-proposal',
    title: '제주, 무장애 관광 선도 도시로의 도약',
    date: '2026년 4월',
    summary:
      '제주특별자치도가 대한민국 무장애 관광의 선도 모델이 되기 위한 전략 제안 보고서입니다. 제주의 관광 특성과 자치도 권한을 활용한 실행 방안을 제시합니다.',
    findings: [
      '제주 연간 관광객 약 1,500만 명 중 장애인·고령자 관광객 비율은 약 8%로, 전국 평균(11%) 대비 낮음',
      '제주특별자치도의 자치입법권을 활용하면 전국 최초 "무장애 관광 진흥 조례" 제정이 가능',
      '올레길 27개 코스 중 휠체어 이용 가능 구간은 3개 코스(약 11%)에 불과',
      '제주 공항-렌터카-숙박-관광지를 잇는 무장애 통합 교통 체계 구축이 핵심 과제',
      '제주형 무장애 관광 인증 브랜드("Barrier-Free Jeju") 도입으로 차별화된 관광 경쟁력 확보 가능',
    ],
    fullContent: `<h2>요약 (Executive Summary)</h2>
<p>제주특별자치도는 연간 1,500만 명이 방문하는 대한민국 최대의 관광 목적지입니다. 그러나 화산섬 특유의 지형적 특성과 무장애 인프라의 부족으로 인해 장애인·고령자에게는 여전히 접근이 어려운 관광지로 남아 있습니다. 본 보고서는 제주가 자치도의 특별한 입법·행정 권한을 활용하여 대한민국 무장애 관광의 선도 모델이 될 수 있는 구체적 전략을 제안합니다.</p>

<h2>1. 제주 무장애 관광의 현주소</h2>
<p>제주도를 방문하는 장애인·고령자 관광객은 연간 약 120만 명으로 추산되지만, 이들의 만족도는 일반 관광객 대비 약 30% 낮은 것으로 조사되었습니다. 주요 불만 사항은 렌터카 외 대중교통 접근성 부족(42%), 관광지 내 이동 편의시설 미흡(31%), 무장애 숙박 정보의 부재(19%) 순입니다.</p>
<p>제주의 대표 관광자원인 올레길 27개 코스 중 휠체어 이용이 가능한 구간은 7코스(용머리-외돌개), 8코스(월평-대평), 20코스(김녕-하도)의 3개 코스(약 11%)에 불과합니다. 한라산 국립공원의 경우 어리목 탐방로 일부 구간만 무장애 데크가 설치되어 있습니다.</p>

<h2>2. 전략 제안</h2>

<h3>2-1. 제도적 기반 구축</h3>
<p>제주특별자치도 특별법에 근거한 자치입법권을 활용하여 전국 최초 「무장애 관광 진흥 조례」를 제정할 것을 제안합니다. 이 조례에는 무장애 관광 시설 인증제, 관광 사업자 편의시설 설치 의무, 무장애 관광 기금 조성 등의 내용을 포함해야 합니다.</p>

<h3>2-2. 통합 교통 체계</h3>
<p>제주공항 도착부터 숙소, 관광지까지 이어지는 끊김 없는(seamless) 무장애 교통 체계를 구축합니다. 구체적으로는 공항 내 장애인 전용 렌터카 연계 서비스, 저상버스 노선 확대(현재 전체 노선의 약 25% → 2028년까지 60%), 관광지 셔틀 서비스 도입 등을 포함합니다.</p>

<h3>2-3. 올레길 무장애 코스 확대</h3>
<p>현재 3개 코스에서 2028년까지 10개 코스로 휠체어 이용 가능 구간을 확대합니다. 기존 자연 경관을 훼손하지 않는 범위에서 목재 데크, 완만한 경사 우회로, 휴식 공간을 설치하고, 각 코스별 상세 접근성 정보를 디지털 지도로 제공합니다.</p>

<h3>2-4. "Barrier-Free Jeju" 인증 브랜드</h3>
<p>제주만의 무장애 관광 인증 브랜드를 도입하여 숙박, 음식점, 관광지, 교통 서비스 등을 대상으로 3등급(우수·양호·기본) 인증 체계를 운영합니다. 인증 시설에는 세제 혜택과 홍보 지원을 제공하여 민간 참여를 유도합니다.</p>

<h2>3. 기대 효과</h2>
<ul>
<li>장애인·고령자 관광객 유치 확대: 연간 120만 → 200만 명(2029년 목표)</li>
<li>관광 소비 증가: 무장애 관광객의 평균 체류일수가 일반 관광객 대비 1.3일 길어 경제적 파급효과 확대</li>
<li>제주의 국제적 브랜드 가치 제고: 아시아 최초의 무장애 관광 인증 도시로서의 위상 확보</li>
<li>고령화 사회 대비: 초고령사회 진입을 앞두고 지속 가능한 관광 모델 선제 구축</li>
</ul>

<h2>4. 실행 로드맵</h2>
<ul>
<li><strong>2026년 하반기:</strong> 무장애 관광 진흥 조례 제정, 전담 조직 신설</li>
<li><strong>2027년:</strong> 무장애 관광 실태 전수조사, 인증 제도 시범 운영, 올레길 2개 코스 추가 정비</li>
<li><strong>2028년:</strong> 통합 교통 체계 구축 완료, 올레길 10개 코스 무장애화, 디지털 플랫폼 고도화</li>
<li><strong>2029년:</strong> "Barrier-Free Jeju" 브랜드 국제 론칭, 성과 평가 및 2차 종합계획 수립</li>
</ul>`,
  },
];

export default function ReportsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function toggleReport(id: string) {
    setExpandedId(expandedId === id ? null : id);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-teal-800 mb-2">보고서 열람</h1>
      <p className="text-gray-500 mb-10">
        제주 무장애 관광에 관한 연구 보고서를 열람할 수 있습니다.
      </p>

      <div className="space-y-8">
        {REPORTS.map((report) => {
          const isExpanded = expandedId === report.id;

          return (
            <article
              key={report.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
            >
              {/* Card header */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-100 text-emerald-800">
                    보고서
                  </span>
                  <span className="text-xs text-gray-400">{report.date}</span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  {report.title}
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {report.summary}
                </p>

                {/* Key findings */}
                <div className="mb-5">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">
                    주요 발견
                  </h3>
                  <ul className="space-y-1.5">
                    {report.findings.map((finding, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-teal-500 mt-1 flex-shrink-0">•</span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => toggleReport(report.id)}
                  className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-teal-700 border border-teal-300 rounded-lg hover:bg-teal-50 transition-colors"
                >
                  {isExpanded ? '보고서 접기' : '전체 보고서 보기'}
                  <svg
                    className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              {/* Expandable full content */}
              {isExpanded && (
                <div className="border-t border-gray-200 bg-gray-50 p-6">
                  <div
                    className="prose prose-sm prose-teal max-w-none
                      prose-headings:text-gray-900 prose-h2:text-lg prose-h2:mt-6 prose-h2:mb-3
                      prose-h3:text-base prose-h3:mt-4 prose-h3:mb-2
                      prose-p:text-gray-700 prose-p:leading-relaxed
                      prose-li:text-gray-700 prose-ul:my-2
                      prose-strong:text-gray-900"
                    dangerouslySetInnerHTML={{ __html: report.fullContent }}
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

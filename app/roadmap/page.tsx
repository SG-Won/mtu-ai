export default function RoadmapPage() {
  const phases = [
    {
      title: "1단계: 현재 프로토타입 (MVP)",
      status: "✓ 진행 중",
      color: "bg-blue-50",
      features: [
        {
          name: "성경 검색·구절 추천",
          target: "학생/교수/목회자",
          effect: "신속한 성경 본문 접근",
          dataScale: "소",
        },
        {
          name: "설교 준비 도우미",
          target: "목회자",
          effect: "설교 준비 시간 단축",
          dataScale: "중",
        },
        {
          name: "웨슬리 Q&A",
          target: "학생/교수",
          effect: "웨슬리안 신학 학습 보조",
          dataScale: "소",
        },
      ],
    },
    {
      title: "2단계: 확대 기능 (개발 예정)",
      status: "계획 중",
      color: "bg-amber-50",
      features: [
        {
          name: "논문·연구소 자료 검색",
          target: "교수/연구원",
          effect: "학술 자료 검색 자동화",
          dataScale: "대",
        },
        {
          name: "수련목회자 고시 대비",
          target: "수련목회자",
          effect: "고시 합격률 향상",
          dataScale: "중",
        },
        {
          name: "목회상담 롤플레이",
          target: "학생/목회자",
          effect: "상담 스킬 연습",
          dataScale: "중",
        },
        {
          name: "묵상 동반자",
          target: "신자",
          effect: "일일 묵상 보조",
          dataScale: "소",
        },
        {
          name: "캠퍼스 도우미",
          target: "학생",
          effect: "학사 정보 안내",
          dataScale: "중",
        },
      ],
    },
    {
      title: "3단계: 엔터프라이즈 기능 (미결정)",
      status: "미래 계획",
      color: "bg-green-50",
      features: [
        {
          name: "포털 로그인 연동",
          target: "감신 학생/교수",
          effect: "개인화된 콘텐츠",
          dataScale: "소",
        },
        {
          name: "개역개정 성경 (유료)",
          target: "모든 사용자",
          effect: "표준 번역본 지원",
          dataScale: "중",
        },
        {
          name: "교수진 검수 모드",
          target: "교수/검수자",
          effect: "AI 답변 품질 관리",
          dataScale: "중",
        },
      ],
    },
  ];

  const needsMap: Record<string, { budget: string; color: string }> = {
    소: { budget: "$5K - $20K", color: "bg-green-100" },
    중: { budget: "$20K - $100K", color: "bg-yellow-100" },
    대: { budget: "$100K+", color: "bg-red-100" },
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-3">로드맵 미리보기</h1>
        <p className="text-lg text-slate-600 mb-4">
          감신 AI 목회·연구 도우미의 발전 계획입니다
        </p>
        <div className="inline-block bg-amber-100 border border-amber-400 text-amber-900 px-4 py-2 rounded-lg text-sm font-medium">
          ⚠️ 이 페이지는 계획 단계이며, 실제 구현은 보장되지 않습니다
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {phases.map((phase, phaseIdx) => (
          <div key={phaseIdx} className={`${phase.color} border-2 border-slate-200 rounded-lg p-6`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{phase.title}</h2>
                <p className="text-slate-600 text-sm mt-1">{phase.status}</p>
              </div>
              {phaseIdx === 0 && (
                <div className="text-3xl animate-pulse">🚀</div>
              )}
            </div>

            {/* Features */}
            <div className="space-y-3">
              {phase.features.map((feature, featureIdx) => (
                <div key={featureIdx} className="bg-white rounded-lg p-4 border border-slate-200">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-slate-900">{feature.name}</h3>
                    <span
                      className={`${needsMap[feature.dataScale].color} px-2 py-1 rounded text-xs font-semibold`}
                    >
                      {needsMap[feature.dataScale].budget}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-600">
                    <div>
                      <span className="font-medium">대상:</span> {feature.target}
                    </div>
                    <div>
                      <span className="font-medium">효과:</span> {feature.effect}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Budget Legend */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h3 className="font-bold text-slate-900 mb-4">필요 데이터·예산 규모</h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(needsMap).map(([scale, { budget, color }]) => (
            <div key={scale} className={`${color} rounded-lg p-4 text-center`}>
              <div className="font-bold text-slate-900">{scale}</div>
              <div className="text-sm text-slate-700">{budget}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Principles */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-bold text-blue-900 mb-4">핵심 원칙</h3>
        <ul className="space-y-2 text-blue-800">
          <li>✓ 모든 기능은 성경 구절 검증을 우선합니다</li>
          <li>✓ 출처를 명확히 표시합니다</li>
          <li>✓ 신학적 균형을 유지합니다</li>
          <li>✓ AI는 조력자이며 대체 불가능한 역할을 하지 않습니다</li>
          <li>✓ 개인정보 보호를 최우선합니다</li>
        </ul>
      </div>

      {/* Contact */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-lg p-6 text-white text-center">
        <h3 className="text-xl font-bold mb-2">피드백이나 제안이 있으신가요?</h3>
        <p className="text-slate-200 mb-4">
          감신 AI 프로젝트에 대한 의견을 공유해주세요
        </p>
        <a
          href="mailto:contact@example.com"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          피드백 보내기
        </a>
      </div>
    </div>
  );
}

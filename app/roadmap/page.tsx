import { theme } from "@/lib/theme";
import { Check } from "lucide-react";

export default function RoadmapPage() {
  const phases = [
    {
      title: "1단계: 현재 프로토타입 (MVP)",
      status: "✓ 진행 중",
      color: theme.colors.primary,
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
      color: theme.colors.warning,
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
      color: theme.colors.success,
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
    소: { budget: "$5K - $20K", color: "#DCF4E8" },
    중: { budget: "$20K - $100K", color: "#FEF3E0" },
    대: { budget: "$100K+", color: "#FDD2D2" },
  };

  const principles = [
    "성경 구절을 LLM이 직접 쓰지 않는다",
    "출처를 명확히 표시한다",
    "신학적 균형을 유지한다",
    "AI는 조력자이지 대체 불가능한 역할을 하지 않는다",
    "개인정보 보호를 최우선한다",
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
      {/* Header */}
      <div style={{ textAlign: "center" }}>
        <h1 style={{ margin: 0, fontSize: "32px", fontWeight: 500, color: theme.colors.text }}>
          로드맵 미리보기
        </h1>
        <p
          style={{
            margin: `${theme.spacing.md} 0 0`,
            fontSize: "15px",
            color: theme.colors.textSecondary,
          }}
        >
          감신 AI 목회·연구 도우미의 발전 계획입니다
        </p>
        <div
          style={{
            display: "inline-block",
            background: theme.colors.orange.light,
            border: `1px solid #FFD4A3`,
            color: theme.colors.orange.dark,
            padding: `8px 12px`,
            borderRadius: theme.borderRadius.sm,
            fontSize: "13px",
            fontWeight: 500,
            marginTop: theme.spacing.md,
          }}
        >
          ⚠️ 이 페이지는 계획 단계이며, 실제 구현은 보장되지 않습니다
        </div>
      </div>

      {/* Timeline */}
      <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {phases.map((phase, phaseIdx) => (
          <div
            key={phaseIdx}
            style={{
              background: theme.colors.cardBg,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              padding: theme.spacing.xl,
              borderLeft: `4px solid ${phase.color}`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: theme.spacing.xl,
                paddingBottom: theme.spacing.md,
                borderBottom: `1px solid ${theme.colors.border}`,
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 500, color: theme.colors.text }}>
                  {phase.title}
                </h2>
                <p
                  style={{
                    margin: `${theme.spacing.md} 0 0`,
                    fontSize: "13px",
                    color: theme.colors.textSecondary,
                  }}
                >
                  {phase.status}
                </p>
              </div>
              {phaseIdx === 0 && <div style={{ fontSize: "24px" }}>🚀</div>}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              {phase.features.map((feature, featureIdx) => (
                <div
                  key={featureIdx}
                  style={{
                    background: theme.colors.hoverBg,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.md,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: theme.spacing.sm,
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 500, color: theme.colors.text }}>
                      {feature.name}
                    </h3>
                    <span
                      style={{
                        background: needsMap[feature.dataScale].color,
                        color: theme.colors.text,
                        padding: `4px 8px`,
                        borderRadius: theme.borderRadius.sm,
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      {needsMap[feature.dataScale].budget}
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: theme.spacing.md, fontSize: "13px", color: theme.colors.textSecondary }}>
                    <div>
                      <span style={{ fontWeight: 500, color: theme.colors.text }}>대상:</span> {feature.target}
                    </div>
                    <div>
                      <span style={{ fontWeight: 500, color: theme.colors.text }}>효과:</span> {feature.effect}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Budget Legend */}
      <div
        style={{
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 500, marginBottom: theme.spacing.xl }}>
          필요 데이터·예산 규모
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: theme.spacing.md }}>
          {Object.entries(needsMap).map(([scale, { budget, color }]) => (
            <div
              key={scale}
              style={{
                background: color,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.xl,
                textAlign: "center",
              }}
            >
              <div style={{ fontWeight: 600, fontSize: "16px", color: theme.colors.text, marginBottom: theme.spacing.sm }}>
                {scale}
              </div>
              <div style={{ fontSize: "13px", color: theme.colors.textSecondary }}>
                {budget}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Principles */}
      <div
        style={{
          background: theme.colors.hoverBg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
        }}
      >
        <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 500, marginBottom: theme.spacing.xl }}>
          핵심 원칙
        </h3>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          {principles.map((principle, idx) => (
            <li
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: theme.spacing.md,
              }}
            >
              <span
                style={{
                  flex: "none",
                  width: "24px",
                  height: "24px",
                  borderRadius: "12px",
                  background: theme.colors.success,
                  color: theme.colors.cardBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: "2px",
                }}
              >
                <Check size={14} strokeWidth={3} />
              </span>
              <span style={{ color: theme.colors.text, fontSize: "14px" }}>
                {principle}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Contact */}
      <div
        style={{
          background: `linear-gradient(to right, ${theme.colors.header}, #1a3a52)`,
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing.xl,
          textAlign: "center",
          color: theme.colors.cardBg,
        }}
      >
        <h3 style={{ margin: 0, fontSize: "22px", fontWeight: 500, marginBottom: theme.spacing.md }}>
          피드백이나 제안이 있으신가요?
        </h3>
        <p
          style={{
            margin: 0,
            marginBottom: theme.spacing.xl,
            fontSize: "14px",
            lineHeight: 1.6,
            color: "#C5CAD6",
          }}
        >
          감신 AI 프로젝트에 대한 의견을 공유해주세요
        </p>
        <a
          href="mailto:contact@example.com"
          style={{
            display: "inline-block",
            background: theme.colors.primary,
            color: theme.colors.cardBg,
            padding: "24px",
            height: "44px",
            borderRadius: theme.borderRadius.sm,
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 500,
            lineHeight: "44px",
          }}
        >
          피드백 보내기
        </a>
      </div>
    </div>
  );
}

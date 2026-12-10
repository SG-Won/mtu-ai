import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { theme } from "@/lib/theme";

export default function Home() {
  const features = [
    {
      title: "성경 검색·구절 추천",
      description:
        "구절 주소로 검색하거나 상황에 맞는 성경 말씀을 AI 추천받으세요. 여러 번역본을 한눈에 비교할 수 있습니다.",
      href: "/bible",
      icon: "📖",
      category: "경건",
      categoryColor: theme.colors.blue.primary,
      categoryBg: theme.colors.blue.light,
      iconBg: theme.colors.blue.light,
    },
    {
      title: "설교 준비 도우미",
      description:
        "본문 선택부터 초안 작성까지 단계별 마법사로 설교를 체계적으로 준비할 수 있습니다.",
      href: "/sermon",
      icon: "✝️",
      category: "실천",
      categoryColor: theme.colors.green.primary,
      categoryBg: theme.colors.green.light,
      iconBg: theme.colors.green.light,
    },
    {
      title: "웨슬리 Q&A",
      description:
        "존 웨슬리의 표준설교를 바탕으로 신학적 질문에 근거 있는 답변을 드립니다.",
      href: "/wesley",
      icon: "🤔",
      category: "학문",
      categoryColor: theme.colors.orange.primary,
      categoryBg: theme.colors.orange.light,
      iconBg: theme.colors.orange.light,
    },
  ];

  const stats = [
    { number: "3", label: "제공 중인 기능", color: theme.colors.primary },
    { number: "8", label: "설교 준비 단계", color: theme.colors.success },
    { number: "5", label: "개발 예정 기능", color: theme.colors.warning },
    { number: "3", label: "엔터프라이즈 검토 기능", color: theme.colors.text },
  ];

  const principles = [
    {
      title: "성경 검증",
      description: "모든 구절을 내장 데이터로 검증한 후 표시하므로 신뢰할 수 있습니다.",
    },
    {
      title: "출처 명시",
      description: "웨슬리 설교 등 모든 답변의 근거를 명확히 표시합니다.",
    },
    {
      title: "신학적 균형",
      description: "해석이 갈리는 주제는 여러 견해를 균형 있게 제시합니다.",
    },
    {
      title: "보조 도구",
      description: "AI는 조력자일 뿐 설교자의 묵상과 준비를 돕습니다.",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
      {/* Hero */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: theme.spacing.xl,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontSize: "12px",
              fontWeight: 500,
              color: theme.colors.orange.dark,
              background: theme.colors.orange.light,
              padding: "4px 10px",
              borderRadius: theme.borderRadius.sm,
            }}
          >
            감리교신학대학교 · 프로토타입
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: 500,
              lineHeight: 1.3,
              color: theme.colors.text,
            }}
          >
            경건 · 학문 · 실천
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "15px",
              lineHeight: 1.6,
              color: theme.colors.textSecondary,
            }}
          >
            감리교신학대학교의 교육이념을 담은 AI 목회·연구 도우미
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.md }}>
          <Link
            href="/bible"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "44px",
              padding: `0 20px`,
              borderRadius: theme.borderRadius.sm,
              background: theme.colors.primary,
              color: theme.colors.cardBg,
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            성경 검색 시작
          </Link>
          <Link
            href="/sermon"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "44px",
              padding: `0 20px`,
              borderRadius: theme.borderRadius.sm,
              background: theme.colors.header,
              color: theme.colors.cardBg,
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            설교 준비 시작
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: theme.spacing.md,
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: theme.colors.cardBg,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: theme.borderRadius.md,
              padding: `18px 20px`,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: "32px",
                fontWeight: 500,
                lineHeight: 1.2,
                color: stat.color,
              }}
            >
              {stat.number}
            </p>
            <p
              style={{
                margin: `6px 0 0`,
                fontSize: "13px",
                color: theme.colors.textSecondary,
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Features */}
      <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 500 }}>
          주요 기능
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: theme.spacing.md,
          }}
        >
          {features.map((feature) => (
            <article
              key={feature.href}
              style={{
                background: theme.colors.cardBg,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius.md,
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: theme.spacing.md,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: theme.borderRadius.lg,
                    background: feature.iconBg,
                    color: feature.categoryColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                  }}
                >
                  {feature.icon}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 500,
                    color: feature.categoryColor,
                    background: feature.categoryBg,
                    padding: "4px 10px",
                    borderRadius: theme.borderRadius.sm,
                  }}
                >
                  {feature.category}
                </span>
              </div>
              <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 500 }}>
                {feature.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: theme.colors.textSecondary,
                  flex: 1,
                }}
              >
                {feature.description}
              </p>
              <Link
                href={feature.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  minHeight: "44px",
                  fontSize: "14px",
                  fontWeight: 500,
                  textDecoration: "none",
                  color: theme.colors.primary,
                }}
              >
                시작하기
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Principles & CTA */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: theme.spacing.md,
          alignItems: "stretch",
        }}
      >
        {/* Principles */}
        <section
          style={{
            flex: "3 1 420px",
            minWidth: 0,
            background: theme.colors.cardBg,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
          }}
        >
          <h2
            style={{
              margin: 0,
              padding: `18px 24px`,
              fontSize: "16px",
              fontWeight: 500,
              borderBottom: `1px solid ${theme.colors.border}`,
            }}
          >
            핵심 원칙
          </h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {principles.map((principle, idx) => (
              <li
                key={principle.title}
                style={{
                  display: "flex",
                  gap: theme.spacing.md,
                  padding: `16px 24px`,
                  borderBottom:
                    idx < principles.length - 1
                      ? `1px solid ${theme.colors.borderLight}`
                      : "none",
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
                  }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <p style={{ margin: 0, fontSize: "14px", fontWeight: 500 }}>
                    {principle.title}
                  </p>
                  <p
                    style={{
                      margin: `4px 0 0`,
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: theme.colors.textSecondary,
                    }}
                  >
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section
          style={{
            flex: "2 1 300px",
            minWidth: 0,
            background: "#1F2A44",
            color: theme.colors.cardBg,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing["2xl"],
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: theme.spacing.md,
          }}
        >
          <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 500, lineHeight: 1.35 }}>
            지금 시작하세요
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#C5CAD6",
            }}
          >
            감신 AI 목회·연구 도우미와 함께 더 나은 설교를 준비하세요.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.md, marginTop: theme.spacing.md }}>
            <Link
              href="/bible"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: `0 18px`,
                borderRadius: theme.borderRadius.sm,
                background: theme.colors.primary,
                color: theme.colors.cardBg,
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              성경 검색 시작
            </Link>
            <Link
              href="/sermon"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: `0 18px`,
                borderRadius: theme.borderRadius.sm,
                border: `1px solid #8C95AA`,
                color: theme.colors.cardBg,
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 500,
                boxSizing: "border-box",
              }}
            >
              설교 준비 시작
            </Link>
          </div>
        </section>
      </div>

      {/* Info */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: theme.spacing.md,
          padding: `14px 18px`,
          background: theme.colors.cardBg,
          border: `1px solid ${theme.colors.primary}`,
          borderRadius: theme.borderRadius.sm,
        }}
      >
        <div style={{ flex: "none" }}>
          <svg
            aria-hidden="true"
            style={{ color: theme.colors.primary, marginTop: "1px" }}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 11v5M12 8h.01"></path>
          </svg>
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            lineHeight: 1.6,
            color: theme.colors.text,
          }}
        >
          <strong style={{ fontWeight: 600, color: theme.colors.primary }}>
            프로토타입 단계
          </strong>{" "}
          — 이 서비스는 감리교신학대학교에 제안하기 위한 프로토타입입니다. 피드백과
          제안은 대학 AI 연구팀으로 보내주세요.
        </p>
      </div>
    </div>
  );
}

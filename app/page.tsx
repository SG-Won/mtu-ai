"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";

export default function Home() {
  const features = [
    {
      title: "성경 검색·구절 추천",
      description:
        "구절을 검색하고 번역본 비교, 원어 분석, 관련 구절, 웨슬리 주해까지 한 화면에서 살펴보세요. 상황에 맞는 말씀 추천도 받을 수 있습니다.",
      href: "/bible",
      category: "경건",
      bgColor: theme.colors.primaryTint,
      textColor: theme.colors.primary,
      categoryBg: theme.colors.primaryTint,
      categoryColor: theme.colors.primary,
    },
    {
      title: "설교 준비 도우미",
      description:
        "주제나 본문 한 줄로 설교 초안과 성경적 근거, 다듬기 가이드를 한 번에 받아 보세요.",
      href: "/sermon",
      category: "실천",
      bgColor: theme.colors.successBg,
      textColor: theme.colors.success,
      categoryBg: theme.colors.successBg,
      categoryColor: theme.colors.success,
    },
    {
      title: "웨슬리 Q&A",
      description:
        "존 웨슬리의 표준설교를 바탕으로 신학적 질문에 근거 있는 답변을 드립니다.",
      href: "/wesley",
      category: "학문",
      bgColor: theme.colors.warningBg,
      textColor: theme.colors.warning,
      categoryBg: theme.colors.warningBg,
      categoryColor: theme.colors.warning,
    },
    {
      title: "말씀 학습",
      description:
        "연구 노트, 읽기 플랜, 수업 연계 과제, 원어 학습 카드로 꾸준히 공부하세요.",
      href: "/study",
      bgColor: theme.colors.primaryTint,
      textColor: theme.colors.primary,
      categoryBg: theme.colors.primaryTint,
      categoryColor: theme.colors.primary,
    },
    {
      title: "목양 도우미",
      description:
        "심방, 병상, 장례, 결혼 등 목양 현장에 맞는 말씀과 기도문 초안을 바로 준비하세요.",
      href: "/pastoral",
      category: "실천",
      bgColor: theme.colors.successBg,
      textColor: theme.colors.success,
      categoryBg: theme.colors.successBg,
      categoryColor: theme.colors.success,
    },
    {
      title: "신학 연구",
      description:
        "학술 자료 찾기, 신학 개념의 흐름, 사본 차이, 논문 검수까지 연구에 필요한 도구를 모았습니다.",
      href: "/research",
      category: "학문",
      bgColor: theme.colors.warningBg,
      textColor: theme.colors.warning,
      categoryBg: theme.colors.warningBg,
      categoryColor: theme.colors.warning,
    },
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
      {/* Hero Banner */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: theme.spacing["2xl"],
          padding: `48px`,
          background: theme.colors.primaryDeep,
          borderRadius: theme.borderRadius.md,
          color: theme.colors.surface,
        }}
      >
        {/* Decorative SVG */}
        <svg
          style={{
            position: "absolute",
            right: "-80px",
            top: "-110px",
            width: "380px",
            height: "380px",
            opacity: 0.08,
          }}
          aria-hidden="true"
          viewBox="0 0 300 300"
          fill="none"
        >
          <circle cx="150" cy="150" r="148" stroke="currentColor" strokeWidth="2" />
          <circle cx="150" cy="150" r="112" stroke="currentColor" strokeWidth="2" />
          <circle cx="150" cy="150" r="76" stroke="currentColor" strokeWidth="2" />
          <path d="M150 100v100M122 130h56" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        </svg>

        <div
          style={{
            position: "relative",
            flex: "1 1 380px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing.lg,
          }}
        >
          <span
            style={{
              alignSelf: "flex-start",
              fontSize: "12px",
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: theme.colors.primaryDeep,
              background: theme.colors.primaryTint,
              padding: "5px 12px",
              borderRadius: theme.borderRadius.md,
            }}
          >
            감리교신학대학교 · SINCE 1887
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: "44px",
              fontWeight: 600,
              lineHeight: 1.25,
              letterSpacing: "-0.01em",
            }}
          >
            경건 · 학문 · 실천
          </h1>
          <p
            style={{
              margin: 0,
              maxWidth: "460px",
              fontSize: "16px",
              lineHeight: 1.7,
              color: theme.colors.onDeepMutedAlt,
            }}
          >
            성경을 바탕으로 한 감리교신학대학교의 AI 목회·연구 도우미. 말씀 연구, 설교
            준비, 목양, 신학 연구까지 한곳에서 시작하세요.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "6px" }}>
            <Link
              href="/bible"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 22px",
                borderRadius: theme.borderRadius.md,
                background: theme.colors.surface,
                color: theme.colors.primaryDeep,
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "1";
              }}
            >
              성경 검색 시작
            </Link>
            <Link
              href="/sermon"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 22px",
                borderRadius: theme.borderRadius.md,
                border: `1px solid ${theme.colors.lineOnDeep}`,
                color: theme.colors.surface,
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 500,
                boxSizing: "border-box",
              }}
            >
              설교 준비 시작
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
        <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 600, color: theme.colors.text }}>
          주요 기능
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: theme.spacing.lg,
          }}
        >
          {features.map((feature) => (
            <article
              key={feature.href}
              style={{
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius.md,
                boxShadow: theme.shadow.card,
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
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: theme.borderRadius.md,
                    background: feature.bgColor,
                    color: feature.textColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                  }}
                >
                  {feature.category === "경건" && "📖"}
                  {feature.category === "실천" && "✝️"}
                  {feature.category === "학문" && "🤔"}
                  {!feature.category && feature.href === "/study" && "📝"}
                  {!feature.category && feature.href === "/research" && "🎓"}
                </div>
                {feature.category && (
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
                )}
              </div>
              <h3 style={{ margin: 0, fontSize: "17px", fontWeight: 500, color: theme.colors.text }}>
                {feature.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: theme.colors.textMuted,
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
            background: theme.colors.surface,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            boxShadow: theme.shadow.card,
          }}
        >
          <h2
            style={{
              margin: 0,
              padding: `18px 24px`,
              fontSize: "16px",
              fontWeight: 500,
              borderBottom: `1px solid ${theme.colors.border}`,
              color: theme.colors.text,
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
                      ? `1px solid ${theme.colors.borderList}`
                      : "none",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "24px",
                    height: "24px",
                    borderRadius: "12px",
                    background: theme.colors.successDeep,
                    color: theme.colors.surface,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      fontWeight: 500,
                      color: theme.colors.text,
                    }}
                  >
                    {principle.title}
                  </p>
                  <p
                    style={{
                      margin: `4px 0 0`,
                      fontSize: "13px",
                      lineHeight: 1.6,
                      color: theme.colors.textMuted,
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
            background: theme.colors.primaryDeep,
            color: theme.colors.surface,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing["2xl"],
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: theme.spacing.md,
          }}
        >
          <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 600, lineHeight: 1.35 }}>
            지금 시작하세요
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              lineHeight: 1.7,
              color: theme.colors.onDeepMuted,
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
                borderRadius: theme.borderRadius.md,
                background: theme.colors.primary,
                color: theme.colors.surface,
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
                borderRadius: theme.borderRadius.md,
                border: `1px solid ${theme.colors.lineOnDeep}`,
                color: theme.colors.surface,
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

      {/* Info Notice */}
      <Notice variant="info">
        <strong>안내:</strong> 이 서비스는 조사·학습·준비를 돕는 보조 도구입니다. AI 답변은 묵상과
        연구를 통해 검증한 후 사용하시기 바랍니다.
      </Notice>
    </div>
  );
}

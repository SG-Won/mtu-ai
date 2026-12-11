"use client";

import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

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
    <div className={styles.container}>
      {/* Hero Banner */}
      <section className={styles.heroBanner}>
        {/* Background Decoration SVG */}
        <svg
          className={styles.decorativeSvg}
          aria-hidden="true"
          viewBox="0 0 36.5 36.5"
          style={{ opacity: 0.2 }}
        >
          <defs>
            <style>
              {`.decorative-cls-1 { fill: currentColor; }
                .decorative-cls-2 { fill-rule: evenodd; fill: currentColor; }
                .decorative-cls-3 { fill: currentColor; }
                .decorative-cls-4 { fill: currentColor; }
                .decorative-cls-5 { fill: currentColor; }`}
            </style>
          </defs>
          <path className="decorative-cls-5" d="M34.2,19c-.4,0-.8-.3-.8-.8s.4-.8.8-.8.8.4.8.8S34.7,19,34.2,19Z"/>
          <path className="decorative-cls-4" d="M18.2,36.5c10.1,0,18.3-8.2,18.3-18.3S28.3,0,18.2,0C8.2,0,0,8.2,0,18.2S8.2,36.5,18.2,36.5Z"/>
          <path className="decorative-cls-3" d="M18.2,35.6c9.6,0,17.4-7.8,17.4-17.4S27.8.9,18.2.9.9,8.6.9,18.2,8.7,35.6,18.2,35.6Z"/>
          <circle cx="2.5" cy="19" r="0.8"/>
          <circle cx="34" cy="19" r="0.8"/>
        </svg>

        <div className={styles.heroContent}>
          <span className={styles.heroTag}>
            감리교신학대학교 · SINCE 1887
          </span>
          <h1 className={styles.heroTitle}>
            경건 · 학문 · 실천
          </h1>
          <p className={styles.heroDescription}>
            성경을 바탕으로 한 감리교신학대학교의 AI 목회·연구 도우미. 말씀 연구, 설교
            준비, 목양, 신학 연구까지 한곳에서 시작하세요.
          </p>
          <div className={styles.heroButtons}>
            <Link
              href="/bible"
              className={styles.heroPrimaryButton}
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
              className={styles.heroSecondaryButton}
            >
              설교 준비 시작
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <h2 className={styles.featuresSectionTitle}>
          주요 기능
        </h2>
        <div className={styles.featuresGrid}>
          {features.map((feature) => (
            <article
              key={feature.href}
              className={styles.featureCard}
            >
              <div className={styles.featureCardHeader}>
                <div
                  className={styles.featureIcon}
                  style={{
                    background: feature.bgColor,
                    color: feature.textColor,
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
                    className={styles.featureCategory}
                    style={{
                      color: feature.categoryColor,
                      background: feature.categoryBg,
                    }}
                  >
                    {feature.category}
                  </span>
                )}
              </div>
              <h3 className={styles.featureCardTitle}>
                {feature.title}
              </h3>
              <p className={styles.featureCardDescription}>
                {feature.description}
              </p>
              <Link
                href={feature.href}
                className={styles.featureCardLink}
              >
                시작하기
                <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Principles & CTA */}
      <div className={styles.principlesCtaWrapper}>
        {/* Principles */}
        <section className={styles.principlesSection}>
          <h2 className={styles.principlesSectionHeader}>
            핵심 원칙
          </h2>
          <ul className={styles.principlesList}>
            {principles.map((principle, idx) => (
              <li
                key={principle.title}
                className={styles.principlesListItem}
                style={{
                  borderBottom:
                    idx < principles.length - 1
                      ? `1px solid ${theme.colors.borderList}`
                      : "none",
                }}
              >
                <span className={styles.principlesCheckIcon}>
                  <Check size={14} strokeWidth={3} />
                </span>
                <div>
                  <p className={styles.principlesItemTitle}>
                    {principle.title}
                  </p>
                  <p className={styles.principlesItemDescription}>
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>
            지금 시작하세요
          </h2>
          <p className={styles.ctaDescription}>
            감신 AI 목회·연구 도우미와 함께 더 나은 설교를 준비하세요.
          </p>
          <div className={styles.ctaButtons}>
            <Link
              href="/bible"
              className={styles.ctaPrimaryButton}
            >
              성경 검색 시작
            </Link>
            <Link
              href="/sermon"
              className={styles.ctaSecondaryButton}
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

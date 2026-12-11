"use client";

import Link from "next/link";
import {
  Home,
  BookOpen,
  Cross,
  Heart,
  MessageCircleQuestion,
  GraduationCap,
  PenLine,
} from "lucide-react";
import { theme } from "@/lib/theme";

const menuItems = [
  { href: "/", label: "홈", icon: Home, description: "서비스 소개 및 기능 안내" },
  {
    href: "/bible",
    label: "성경 검색",
    icon: BookOpen,
    description: "구절 검색 및 AI 추천",
  },
  {
    href: "/sermon",
    label: "설교 도우미",
    icon: Cross,
    description: "주제나 본문 한 줄로 설교 초안과 성경적 근거, 다듬기 가이드를 한 번에 받아 보세요.",
  },
  {
    href: "/pastoral",
    label: "목양 도우미",
    icon: Heart,
    description: "상황별 말씀과 기도문",
  },
  {
    href: "/wesley",
    label: "웨슬리 Q&A",
    icon: MessageCircleQuestion,
    description: "신학적 질문 답변",
  },
  {
    href: "/research",
    label: "신학 연구",
    icon: GraduationCap,
    description: "학술 자료와 연구 도구",
  },
  {
    href: "/study",
    label: "말씀 학습",
    icon: PenLine,
    description: "연구 노트와 읽기 플랜",
  },
];

export default function MenuPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {/* Page Header */}
      <div
        style={{
          background: theme.colors.primaryDeep,
          color: theme.colors.surface,
          padding: `32px ${theme.spacing.xl}`,
          position: "relative",
          overflow: "hidden",
          borderRadius: theme.borderRadius.md,
        }}
      >
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: 600,
              color: theme.colors.surface,
              marginBottom: theme.spacing.md,
            }}
          >
            전체 메뉴
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "15px",
              lineHeight: 1.6,
              color: theme.colors.onDeepMutedAlt,
            }}
          >
            성경을 바탕으로 한 감신 AI의 모든 서비스
          </p>
        </div>
      </div>

      {/* Menu Items */}
      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: theme.spacing.lg,
          }}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: theme.spacing.lg,
                  padding: theme.spacing.lg,
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  boxShadow: theme.shadow.card,
                  textDecoration: "none",
                  color: theme.colors.text,
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = theme.colors.primary;
                  e.currentTarget.style.boxShadow = `0 0 0 2px ${theme.colors.primaryTint}`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = theme.colors.border;
                  e.currentTarget.style.boxShadow = theme.shadow.card;
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.primaryTint,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: theme.colors.primary,
                    flex: "none",
                  }}
                >
                  <Icon size={28} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 600, marginBottom: theme.spacing.sm }}>
                    {item.label}
                  </h2>
                  <p style={{ margin: 0, fontSize: "13px", color: theme.colors.textMuted }}>
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer Notice */}
        <div
          style={{
            background: theme.colors.primaryTint,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            padding: theme.spacing.lg,
            marginTop: theme.spacing.xl,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: 1.6,
              color: theme.colors.text,
            }}
          >
            <strong style={{ display: "block", marginBottom: theme.spacing.sm }}>주의사항</strong>
            AI 초안은 묵상과 준비를 돕는 자료입니다. 중요한 결정이나 사역 전에는 항상 기도하고
            성경 말씀을 직접 확인하세요.
          </p>
        </div>
      </div>
    </div>
  );
}

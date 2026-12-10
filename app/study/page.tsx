"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Chip } from "@/components/ui/Chip";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";

// TODO(API): Replace with actual localStorage/database
const mockStudyData = {
  notes: [
    {
      id: 1,
      verse: "요 3:16",
      title: "사랑의 선물",
      category: "원어",
      date: "2026-12-10",
    },
  ],
  readingPlans: [
    {
      name: "신약 통독",
      current: 42,
      total: 260,
      todayVerse: "마 1:1-25",
    },
  ],
};

export default function StudyPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <PageBanner
        pageName="말씀 학습"
        title="말씀 학습"
        description="연구 노트, 읽기 플랜, 수업 연계 과제, 원어 학습 카드로 꾸준히 공부하세요"
      />

      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {/* Research Notes Section */}
        <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>
              나의 연구 노트
            </h2>
            <button
              style={{
                height: "40px",
                padding: `0 16px`,
                border: "none",
                borderRadius: theme.borderRadius.md,
                background: theme.colors.primary,
                color: theme.colors.surface,
                fontSize: "13px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              새 노트
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
            {["전체", "원어", "주석", "설교"].map((cat) => (
              <Chip
                key={cat}
                selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Chip>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.sm }}>
            {mockStudyData.notes.map((note) => (
              <div
                key={note.id}
                style={{
                  background: theme.colors.surface,
                  border: `1px solid ${theme.colors.border}`,
                  borderRadius: theme.borderRadius.md,
                  padding: theme.spacing.lg,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: theme.colors.text }}>
                    {note.verse}
                  </div>
                  <div style={{ fontSize: "13px", color: theme.colors.textMuted }}>
                    {note.title} · {note.category} · {note.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reading Plans Section */}
        <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: theme.colors.text }}>
            읽기 플랜
          </h2>

          {mockStudyData.readingPlans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: theme.colors.surface,
                border: `1px solid ${theme.colors.border}`,
                borderRadius: theme.borderRadius.md,
                padding: theme.spacing.lg,
                display: "flex",
                flexDirection: "column",
                gap: theme.spacing.md,
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600, marginBottom: theme.spacing.sm }}>
                  {plan.name}
                </h3>
                <div
                  style={{
                    height: "6px",
                    background: theme.colors.surfaceSoft,
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: theme.colors.primary,
                      width: `${(plan.current / plan.total) * 100}%`,
                    }}
                  />
                </div>
                <div style={{ fontSize: "12px", color: theme.colors.textMuted, marginTop: theme.spacing.sm }}>
                  {plan.current} / {plan.total}일
                </div>
              </div>

              <div style={{ display: "flex", gap: theme.spacing.md, flexWrap: "wrap" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", color: theme.colors.textMuted, marginBottom: theme.spacing.sm }}>
                    오늘 본문
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: theme.colors.text }}>
                    {plan.todayVerse}
                  </div>
                </div>
                <button
                  style={{
                    height: "40px",
                    padding: `0 16px`,
                    border: "none",
                    borderRadius: theme.borderRadius.md,
                    background: theme.colors.primary,
                    color: theme.colors.surface,
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  오늘 본문 읽기
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* Coming Soon Section */}
        <Notice variant="info">
          <strong>곧 추가될 기능:</strong> 수업 연계 과제, 원어 학습 카드 등 더 많은 학습 도구가 준비 중입니다.
        </Notice>
      </div>
    </div>
  );
}

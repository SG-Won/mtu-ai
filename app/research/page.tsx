"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Tabs } from "@/components/ui/Tabs";
import { Chip } from "@/components/ui/Chip";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";

// TODO(API): Replace with actual API calls
const mockResearchData = {
  academicResults: [
    {
      id: 1,
      title: "웨슬리 신학과 감리교 정체성",
      author: "김OO",
      source: "감신 도서관",
      year: 2023,
    },
    {
      id: 2,
      title: "초대 교회의 성화론 연구",
      author: "이OO",
      source: "KCI 국내 학술지",
      year: 2022,
    },
  ],
  concepts: [
    {
      era: "성경",
      title: "은총의 의미",
      description: "하나님의 거저주는 선물",
    },
    {
      era: "초대 교회",
      title: "은총을 받는 신자",
      description: "하나님의 은혜에 대한 반응",
    },
    {
      era: "종교개혁",
      title: "값없는 은혜",
      description: "믿음만으로 의롭게 됨",
    },
    {
      era: "존 웨슬리",
      title: "은총의 수단",
      description: "주의 만찬, 기도, 성경",
    },
    {
      era: "현대",
      title: "은총과 사회정의",
      description: "세상을 변화시키는 은혜",
    },
  ],
};

export default function ResearchPage() {
  const [activeTab, setActiveTab] = useState("academic");
  const [selectedConcept, setSelectedConcept] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <PageBanner
        pageName="신학 연구"
        title="신학 연구"
        description="학술 자료 찾기, 신학 개념의 흐름, 사본 차이, 논문 검수까지 연구에 필요한 도구를 모았습니다"
        category="학문"
      />

      <div style={{ padding: theme.spacing["2xl"], display: "flex", flexDirection: "column", gap: theme.spacing.xl }}>
        {/* Tabs */}
        <Tabs
          tabs={["학술 자료", "개념의 흐름", "사본 차이", "논문 검수"]}
          activeTab={activeTab === "academic" ? "학술 자료" : activeTab === "concept" ? "개념의 흐름" : ""}
          onTabChange={(tab) => {
            if (tab === "학술 자료") setActiveTab("academic");
            else if (tab === "개념의 흐름") setActiveTab("concept");
          }}
        />

        {/* Academic Resources Tab */}
        {activeTab === "academic" && (
          <section style={{ display: "flex", flexDirection: "column", gap: theme.spacing.lg }}>
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              <input
                type="text"
                placeholder="검색어 입력"
                style={{
                  width: "100%",
                  padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                  border: `1px solid ${theme.colors.inputBorder}`,
                  borderRadius: theme.borderRadius.md,
                  fontSize: "14px",
                }}
              />
              <div style={{ display: "flex", flexWrap: "wrap", gap: theme.spacing.sm }}>
                {["감신 도서관", "신학과 세계", "KCI 국내 학술지", "해외 학술지"].map((source) => (
                  <Chip key={source}>{source}</Chip>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.md }}>
              {mockResearchData.academicResults.map((item) => (
                <div
                  key={item.id}
                  style={{
                    background: theme.colors.surface,
                    border: `1px solid ${theme.colors.border}`,
                    borderRadius: theme.borderRadius.md,
                    padding: theme.spacing.lg,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600, marginBottom: theme.spacing.sm }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      color: theme.colors.textMuted,
                      marginBottom: theme.spacing.sm,
                    }}
                  >
                    {item.author} · {item.source} · {item.year}
                  </p>
                  <div style={{ display: "flex", gap: theme.spacing.sm }}>
                    <button
                      style={{
                        padding: `6px 12px`,
                        border: "none",
                        borderRadius: theme.borderRadius.sm,
                        background: theme.colors.warningBg,
                        color: theme.colors.warning,
                        fontSize: "12px",
                        fontWeight: 500,
                        cursor: "pointer",
                      }}
                    >
                      AI 요약
                    </button>
                    <button
                      style={{
                        padding: `6px 12px`,
                        border: "none",
                        borderRadius: theme.borderRadius.sm,
                        background: theme.colors.primaryTint,
                        color: theme.colors.primary,
                        fontSize: "12px",
                        fontWeight: 500,
                        cursor: "pointer",
                      }}
                    >
                      인용 추가
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Concept Timeline Tab */}
        {activeTab === "concept" && (
          <section style={{ display: "flex", gap: theme.spacing.xl }}>
            {/* Concept Chips */}
            <div style={{ display: "flex", flexDirection: "column", gap: theme.spacing.sm, minWidth: "150px" }}>
              {["성화", "칭의", "은총", "그리스도인의 완전"].map((concept) => (
                <Chip key={concept}>{concept}</Chip>
              ))}
            </div>

            {/* Timeline */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: theme.spacing.lg }}>
              {mockResearchData.concepts.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: theme.spacing.lg,
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      minWidth: "120px",
                      padding: theme.spacing.md,
                      background: idx === 3 ? theme.colors.primaryTint : theme.colors.surfaceSoft,
                      borderRadius: theme.borderRadius.md,
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "12px", fontWeight: 600, color: theme.colors.text }}>
                      {item.era}
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600 }}>{item.title}</h3>
                    <p style={{ margin: `${theme.spacing.sm} 0 0`, fontSize: "13px", color: theme.colors.textMuted }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Info Notice */}
        <Notice variant="info">
          <strong>개발 중:</strong> 더 많은 기능이 준비 중입니다. API 연동 후 완전히 활성화됩니다.
        </Notice>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Tabs } from "@/components/ui/Tabs";
import { Chip } from "@/components/ui/Chip";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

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
    <div className={styles.container}>
      <PageBanner
        pageName="신학 연구"
        title="신학 연구"
        description="학술 자료 찾기, 신학 개념의 흐름, 사본 차이, 논문 검수까지 연구에 필요한 도구를 모았습니다"
        category="학문"
      />

      <div className={styles.contentWrapper}>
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
          <section className={styles.academicSection}>
            <div className={styles.searchInputGroup}>
              <input
                type="text"
                placeholder="검색어 입력"
                className={styles.searchInput}
              />
              <div className={styles.chipRow}>
                {["감신 도서관", "신학과 세계", "KCI 국내 학술지", "해외 학술지"].map((source) => (
                  <Chip key={source}>{source}</Chip>
                ))}
              </div>
            </div>

            <div className={styles.resultsList}>
              {mockResearchData.academicResults.map((item) => (
                <div
                  key={item.id}
                  className={styles.resultCard}
                >
                  <h3 className={styles.resultCardTitle}>
                    {item.title}
                  </h3>
                  <p className={styles.resultCardMeta}>
                    {item.author} · {item.source} · {item.year}
                  </p>
                  <div className={styles.resultCardActions}>
                    <button className={styles.resultButton + " " + styles.resultButtonWarning}>
                      AI 요약
                    </button>
                    <button className={styles.resultButton + " " + styles.resultButtonPrimary}>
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
          <section className={styles.conceptSection}>
            {/* Concept Chips */}
            <div className={styles.conceptChips}>
              {["성화", "칭의", "은총", "그리스도인의 완전"].map((concept) => (
                <Chip key={concept}>{concept}</Chip>
              ))}
            </div>

            {/* Timeline */}
            <div className={styles.timelineContainer}>
              {mockResearchData.concepts.map((item, idx) => (
                <div
                  key={idx}
                  className={styles.timelineItem}
                >
                  <div
                    className={`${styles.timelineEra} ${idx === 3 ? styles.timelineEraHighlight : ""}`}
                  >
                    <div className={styles.timelineEraText}>
                      {item.era}
                    </div>
                  </div>
                  <div className={styles.timelineContent}>
                    <h3 className={styles.timelineContentTitle}>{item.title}</h3>
                    <p className={styles.timelineContentDescription}>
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

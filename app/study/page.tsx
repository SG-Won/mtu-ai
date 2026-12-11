"use client";

import { useState } from "react";
import { PageBanner } from "@/components/layout/PageBanner";
import { Chip } from "@/components/ui/Chip";
import { Notice } from "@/components/ui/Notice";
import { theme } from "@/lib/theme";
import styles from "./page.module.css";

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
    <div className={styles.container}>
      <PageBanner
        pageName="말씀 학습"
        title="말씀 학습"
        description="연구 노트, 읽기 플랜, 수업 연계 과제, 원어 학습 카드로 꾸준히 공부하세요"
      />

      <div className={styles.contentWrapper}>
        {/* Research Notes Section */}
        <section className={styles.notesSection}>
          <div className={styles.notesSectionHeader}>
            <h2 className={styles.notesSectionTitle}>
              나의 연구 노트
            </h2>
            <button className={styles.newNoteButton}>
              새 노트
            </button>
          </div>

          <div className={styles.categoryChips}>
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

          <div className={styles.notesList}>
            {mockStudyData.notes.map((note) => (
              <div
                key={note.id}
                className={styles.noteCard}
              >
                <div className={styles.noteCardContent}>
                  <div className={styles.noteCardVerse}>
                    {note.verse}
                  </div>
                  <div className={styles.noteCardMeta}>
                    {note.title} · {note.category} · {note.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reading Plans Section */}
        <section className={styles.plansSection}>
          <h2 className={styles.plansSectionTitle}>
            읽기 플랜
          </h2>

          {mockStudyData.readingPlans.map((plan) => (
            <div
              key={plan.name}
              className={styles.planCard}
            >
              <div className={styles.planHeader}>
                <h3 className={styles.planTitle}>
                  {plan.name}
                </h3>
                <div className={styles.progressBarContainer}>
                  <div
                    className={styles.progressBar}
                    style={{
                      width: `${(plan.current / plan.total) * 100}%`,
                    }}
                  />
                </div>
                <div className={styles.progressText}>
                  {plan.current} / {plan.total}일
                </div>
              </div>

              <div className={styles.planContent}>
                <div className={styles.planTodaySection}>
                  <div className={styles.planTodayLabel}>
                    오늘 본문
                  </div>
                  <div className={styles.planTodayVerse}>
                    {plan.todayVerse}
                  </div>
                </div>
                <button className={styles.planButton}>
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

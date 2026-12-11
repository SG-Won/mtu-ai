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
import styles from "./page.module.css";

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
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>전체 메뉴</h1>
          <p className={styles.subtitle}>성경을 바탕으로 한 감신 AI의 모든 서비스</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.grid}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={styles.menuCard}>
                <div className={styles.icon}>
                  <Icon size={28} />
                </div>
                <div>
                  <h2 className={styles.cardTitle}>{item.label}</h2>
                  <p className={styles.cardDescription}>{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.notice}>
          <p className={styles.noticeText}>
            <strong className={styles.noticeTitle}>주의사항</strong>
            AI 초안은 묵상과 준비를 돕는 자료입니다. 중요한 결정이나 사역 전에는 항상 기도하고
            성경 말씀을 직접 확인하세요.
          </p>
        </div>
      </div>
    </div>
  );
}

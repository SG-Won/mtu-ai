"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, User } from "lucide-react";
import styles from "./AppHeader.module.css";
import { normalizeBibleReference } from "@/lib/bible-parser";

export function AppHeader() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      // 성경 참조 정규화
      const normalized = normalizeBibleReference(searchQuery.trim());
      router.push(`/bible?q=${encodeURIComponent(normalized)}`);
    }
  };

  return (
    <header className={styles.header}>
      {/* Left: Logo + Title */}
      <div className={styles.headerLeft}>
        <Link href="/" className={styles.logoLink}>
          <img
            src="/mtu-logo.svg"
            alt="감리교신학대학교"
            className={styles.logoImage}
          />
        </Link>
        <div className={styles.divider} />
        <Link href="/" className={styles.titleLink}>
          <div className={styles.titleMain}>감신 AI</div>
          <div className={styles.titleSub}>목회·연구 도우미</div>
        </Link>
      </div>

      {/* Mobile: Logo + Title */}
      <Link href="/" className={styles.mobileTitle}>
        <img
          src="/mtu-logo.svg"
          alt="감리교신학대학교"
          className={styles.mobileTitleImage}
        />
        <div className={styles.mobileTitleText}>감신 AI</div>
      </Link>

      {/* Center: Search */}
      <div className={styles.searchContainer}>
        <Search size={18} />
        <input
          type="text"
          placeholder="구절, 설교 주제, 신학 질문 검색"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleSearch}
          className={styles.searchInput}
        />
      </div>

      {/* Right: Notification & Account */}
      <div className={styles.headerRight}>
        <button
          aria-label="알림"
          className={styles.iconButton}
          title="TODO"
        >
          <Bell size={20} />
        </button>
        <button
          aria-label="계정"
          className={styles.iconButton}
          title="TODO"
        >
          <User size={20} />
        </button>
      </div>
    </header>
  );
}

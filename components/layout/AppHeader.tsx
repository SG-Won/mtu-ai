"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, User } from "lucide-react";
import { theme } from "@/lib/theme";
import { normalizeBibleReference } from "@/lib/bible-parser";
import styles from "./AppHeader.module.css";

export function AppHeader() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      const normalized = normalizeBibleReference(searchQuery.trim());
      router.push(`/bible?q=${encodeURIComponent(normalized)}`);
    }
  };

  return (
    <header className={styles.header}>
      {/* Left: Logo + Title */}
      <div className={styles.left}>
        <Link href="/" className={styles.logo}>
          <img
            src="/mtu-logo.svg"
            alt="감리교신학대학교"
          />
        </Link>
        <div className={styles.divider} />
        <Link href="/" className={styles.titleLink}>
          <div className={styles.brandName}>감신 AI</div>
          <div className={styles.brandSubtitle}>목회·연구 도우미</div>
        </Link>
      </div>

      {/* Mobile: Logo + Title */}
      <Link href="/" className={styles.titleMobile}>
        <img
          src="/mtu-logo.svg"
          alt="감리교신학대학교"
          className={styles.mobileLogoImg}
        />
        <div className={styles.mobileBrandName}>감신 AI</div>
      </Link>

      {/* Center: Search */}
      <div className={styles.search}>
        <Search size={18} color={theme.colors.textMuted} />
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
      <div className={styles.right}>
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

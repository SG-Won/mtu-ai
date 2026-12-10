"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, User } from "lucide-react";
import { theme } from "@/lib/theme";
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
    <>
      <style>{`
        @media (max-width: 767px) {
          .app-header { flex-direction: column !important; }
          .app-header-left { display: none; }
          .app-header-title-mobile { display: flex !important; }
          .app-header-search { width: 100% !important; }
        }
        @media (min-width: 768px) {
          .app-header-title-mobile { display: none !important; }
        }
      `}</style>
      <header
        style={{
          background: theme.colors.header,
          borderTop: `3px solid ${theme.colors.primary}`,
          borderBottom: `1px solid ${theme.colors.border}`,
          padding: `0 ${theme.spacing.xl}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: theme.spacing.lg,
          minHeight: "64px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
        className="app-header"
      >
        {/* Left: Logo + Title */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: theme.spacing.lg,
            minWidth: 0,
          }}
          className="app-header-left"
        >
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <img
              src="/mtu-logo.svg"
              alt="감리교신학대학교"
              style={{ height: "36px" }}
            />
          </Link>
          <div
            style={{
              width: "1px",
              height: "24px",
              background: theme.colors.border,
            }}
          />
          <Link
            href="/"
            style={{
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: theme.colors.primary,
              }}
            >
              감신 AI
            </div>
            <div
              style={{
                fontSize: "12px",
                color: theme.colors.textMuted,
              }}
            >
              목회·연구 도우미
            </div>
          </Link>
        </div>

        {/* Mobile: Logo + Title */}
        <Link
          href="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: theme.spacing.md,
          }}
          className="app-header-title-mobile"
        >
          <img
            src="/mtu-logo.svg"
            alt="감리교신학대학교"
            style={{ height: "26px" }}
          />
          <div
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: theme.colors.primary,
            }}
          >
            감신 AI
          </div>
        </Link>

        {/* Center: Search */}
        <div
          className="app-header-search"
          style={{
            flex: 1,
            maxWidth: "400px",
            display: "flex",
            alignItems: "center",
            gap: theme.spacing.sm,
            background: theme.colors.surfaceSoft,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
            padding: `0 ${theme.spacing.md}`,
            height: "40px",
          }}
        >
          <Search size={18} color={theme.colors.textMuted} />
          <input
            type="text"
            placeholder="구절, 설교 주제, 신학 질문 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleSearch}
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "14px",
              color: theme.colors.text,
            }}
          />
        </div>

        {/* Right: Notification & Account */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: theme.spacing.lg,
          }}
        >
          <button
            aria-label="알림"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              color: theme.colors.textMuted,
            }}
            title="TODO"
          >
            <Bell size={20} />
          </button>
          <button
            aria-label="계정"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "flex",
              alignItems: "center",
              color: theme.colors.textMuted,
            }}
            title="TODO"
          >
            <User size={20} />
          </button>
        </div>
      </header>
    </>
  );
}

"use client";

import Link from "next/link";
import { Menu, Bell, User, Search } from "lucide-react";
import { theme } from "@/lib/theme";
import { useState } from "react";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [searchValue, setSearchValue] = useState("");

  return (
    <header
      style={{
        background: theme.colors.header,
        color: theme.colors.cardBg,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: theme.spacing.md,
        padding: `${theme.spacing.sm} ${theme.spacing.xl}`,
        boxSizing: "border-box",
      }}
    >
      <button
        type="button"
        aria-label="메뉴 열기"
        onClick={onMenuClick}
        style={{
          width: "44px",
          height: "44px",
          border: 0,
          borderRadius: theme.borderRadius.md,
          background: theme.colors.warning,
          color: theme.colors.header,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
        }}
      >
        <Menu size={20} strokeWidth={2} />
      </button>

      <Link
        href="/"
        style={{
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: theme.colors.cardBg,
          marginRight: theme.spacing.md,
        }}
      >
        <span style={{ fontSize: "17px", fontWeight: 600, lineHeight: 1.2 }}>
          감신 AI
        </span>
        <span style={{ fontSize: "12px", color: "#C5CAD6", lineHeight: 1.4 }}>
          목회·연구 도우미
        </span>
      </Link>

      <label
        style={{
          flex: "1 1 280px",
          maxWidth: "520px",
          display: "flex",
          alignItems: "center",
          gap: theme.spacing.md,
          height: "44px",
          padding: `0 ${theme.spacing.md}`,
          background: "#3A4256",
          borderRadius: theme.borderRadius.md,
          boxSizing: "border-box",
          color: "#C5CAD6",
        }}
      >
        <Search size={18} strokeWidth={2} />
        <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          검색
        </span>
        <input
          type="search"
          placeholder="구절, 설교 주제, 신학 질문 검색"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          style={{
            flex: 1,
            minWidth: 0,
            border: 0,
            background: "transparent",
            color: theme.colors.cardBg,
            font: "inherit",
            fontSize: "13px",
            outline: "none",
          }}
        />
      </label>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: theme.spacing.sm }}>
        <button
          type="button"
          aria-label="알림"
          style={{
            width: "44px",
            height: "44px",
            border: 0,
            borderRadius: theme.borderRadius.md,
            background: "transparent",
            color: theme.colors.cardBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <Bell size={20} strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label="계정"
          style={{
            width: "44px",
            height: "44px",
            border: 0,
            borderRadius: theme.borderRadius.md,
            background: "transparent",
            color: theme.colors.cardBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
        >
          <User size={20} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}

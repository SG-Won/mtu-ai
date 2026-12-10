"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  PenTool,
  MessageCircle,
  Map,
  AlertCircle,
} from "lucide-react";
import { theme } from "@/lib/theme";

interface SidebarProps {
  isOpen?: boolean;
}

const menuItems = [
  { href: "/", label: "홈", icon: Home },
  { href: "/bible", label: "성경 검색", icon: BookOpen },
  { href: "/sermon", label: "설교 도우미", icon: PenTool },
  { href: "/wesley", label: "웨슬리 Q&A", icon: MessageCircle },
  { href: "/roadmap", label: "로드맵", icon: Map },
];

export function Sidebar({ isOpen = true }: SidebarProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="주 메뉴"
      style={{
        flex: "1 1 232px",
        background: theme.colors.cardBg,
        borderRight: `1px solid ${theme.colors.border}`,
        padding: `${theme.spacing.xl} ${theme.spacing.md}`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing.sm,
      }}
    >
      <p
        style={{
          margin: `${theme.spacing.sm} ${theme.spacing.md} ${theme.spacing.md}`,
          fontSize: "12px",
          fontWeight: 500,
          color: theme.colors.textTertiary,
          letterSpacing: "0.04em",
        }}
      >
        메뉴
      </p>

      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            style={{
              display: "flex",
              alignItems: "center",
              gap: theme.spacing.md,
              minHeight: "44px",
              padding: `0 ${theme.spacing.md}`,
              borderRadius: theme.borderRadius.md,
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              color: isActive ? theme.colors.primary : theme.colors.text,
              background: isActive ? theme.colors.blue.light : "transparent",
              transition: "all 0.2s",
            }}
          >
            <Icon size={18} strokeWidth={1.8} />
            {item.label}
          </Link>
        );
      })}

      <div
        style={{
          marginTop: theme.spacing.xl,
          padding: theme.spacing.lg,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.borderRadius.lg,
          background: theme.colors.hoverBg,
        }}
      >
        <p style={{ margin: "0 0 6px", fontSize: "13px", fontWeight: 500, color: theme.colors.text }}>
          주의사항
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            lineHeight: 1.6,
            color: theme.colors.textSecondary,
          }}
        >
          AI 초안은 묵상과 준비를 돕는 자료입니다.
        </p>
      </div>
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Cross,
  Heart,
  MessageCircleQuestion,
  GraduationCap,
  PenLine,
} from "lucide-react";
import { theme } from "@/lib/theme";

const menuItems = [
  { href: "/", label: "홈", icon: Home },
  { href: "/bible", label: "성경 검색", icon: BookOpen },
  { href: "/sermon", label: "설교 도우미", icon: Cross },
  { href: "/pastoral", label: "목양 도우미", icon: Heart },
  { href: "/wesley", label: "웨슬리 Q&A", icon: MessageCircleQuestion },
  { href: "/research", label: "신학 연구", icon: GraduationCap },
  { href: "/study", label: "말씀 학습", icon: PenLine },
];

export function SideNav() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .side-nav { display: none !important; }
        }
      `}</style>
      <aside
        className="side-nav"
        style={{
          width: "232px",
          background: theme.colors.surface,
          borderRight: `1px solid ${theme.colors.border}`,
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: "64px",
          height: "calc(100vh - 64px)",
          overflowY: "auto",
        }}
      >
        {/* Menu Items */}
        <nav style={{ flex: 1, padding: theme.spacing.lg }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <li key={item.href} style={{ marginBottom: theme.spacing.md }}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: theme.spacing.md,
                      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                      borderRadius: theme.borderRadius.md,
                      background: isActive ? theme.colors.primaryTint : "transparent",
                      color: isActive ? theme.colors.primary : theme.colors.text,
                      textDecoration: "none",
                      fontSize: "14px",
                      fontWeight: isActive ? 600 : 500,
                      transition: "all 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = theme.colors.surfaceSoft;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.background = "transparent";
                      }
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Info Card */}
        <div
          style={{
            margin: theme.spacing.lg,
            padding: theme.spacing.lg,
            background: theme.colors.primaryTint,
            border: `1px solid ${theme.colors.border}`,
            borderRadius: theme.borderRadius.md,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              lineHeight: 1.6,
              color: theme.colors.text,
            }}
          >
            <strong style={{ display: "block", marginBottom: theme.spacing.sm }}>
              주의사항
            </strong>
            AI 초안은 묵상과 준비를 돕는 자료입니다.
          </p>
        </div>
      </aside>
    </>
  );
}

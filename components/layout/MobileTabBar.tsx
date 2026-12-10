"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Cross,
  Heart,
  LayoutGrid,
} from "lucide-react";
import { theme } from "@/lib/theme";

const tabs = [
  { href: "/", label: "홈", icon: Home },
  { href: "/bible", label: "성경", icon: BookOpen },
  { href: "/sermon", label: "설교", icon: Cross },
  { href: "/pastoral", label: "목양", icon: Heart },
  { href: "/menu", label: "전체", icon: LayoutGrid },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <>
      <style>{`
        @media (min-width: 768px) {
          .mobile-tab-bar { display: none !important; }
        }
      `}</style>
      <nav
        className="mobile-tab-bar"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          background: theme.colors.surface,
          borderTop: `1px solid ${theme.colors.border}`,
          display: "flex",
          justifyContent: "space-around",
          paddingBottom: "max(env(safe-area-inset-bottom), 0px)",
          zIndex: 100,
        }}
      >
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: `${theme.spacing.md} ${theme.spacing.sm}`,
                minHeight: "56px",
                textDecoration: "none",
                color: isActive ? theme.colors.primary : theme.colors.textMuted,
                fontSize: "11px",
                fontWeight: isActive ? 600 : 500,
                borderTop: isActive ? `2px solid ${theme.colors.primary}` : "none",
                transition: "all 0.2s",
              }}
            >
              <Icon size={24} style={{ marginBottom: "2px" }} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

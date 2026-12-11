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
import styles from "./MobileTabBar.module.css";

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
    <nav className={styles.tabNav}>
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        const Icon = tab.icon;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`${styles.tabLink} ${isActive ? styles["tabLink--active"] : ""}`}
          >
            <Icon size={24} className={styles.tabIcon} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

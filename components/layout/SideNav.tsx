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
import styles from "./SideNav.module.css";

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
    <aside className={styles.sidebar}>
      {/* Menu Items */}
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.href} className={styles.navItem}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${styles.navLink} ${isActive ? styles["navLink--active"] : ""}`}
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
      <div className={styles.infoCard}>
        <p className={styles.infoCardText}>
          <strong className={styles.infoCardTitle}>주의사항</strong>
          AI 초안은 묵상과 준비를 돕는 자료입니다.
        </p>
      </div>
    </aside>
  );
}

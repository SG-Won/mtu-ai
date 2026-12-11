import styles from "./SourceBadge.module.css";

interface SourceBadgeProps {
  type: "본문" | "주석" | "AI 요약" | "AI 초안" | "AI 제안" | "여러 견해 있음";
}

export function SourceBadge({ type }: SourceBadgeProps) {
  const badgeClassMap = {
    "본문": styles.badgeSuccess,
    "주석": styles.badgePrimary,
    "AI 요약": styles.badgeWarning,
    "AI 초안": styles.badgeWarning,
    "AI 제안": styles.badgeWarning,
    "여러 견해 있음": styles.badgeNeutral,
  };

  const badgeClass = badgeClassMap[type];

  return (
    <span className={`${styles.badge} ${badgeClass}`}>
      ✓ {type}
    </span>
  );
}

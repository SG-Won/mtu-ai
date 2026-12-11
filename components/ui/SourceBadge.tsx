import styles from "./SourceBadge.module.css";

interface SourceBadgeProps {
  type: "본문" | "주석" | "AI 요약" | "AI 초안" | "AI 제안" | "여러 견해 있음";
}

const typeToClassName = {
  "본문": "badge--original",
  "주석": "badge--annotation",
  "AI 요약": "badge--aiSummary",
  "AI 초안": "badge--aiDraft",
  "AI 제안": "badge--aiSuggestion",
  "여러 견해 있음": "badge--multipleViews",
};

export function SourceBadge({ type }: SourceBadgeProps) {
  const className = typeToClassName[type];

  return (
    <span className={`${styles.badge} ${styles[className]}`}>
      ✓ {type}
    </span>
  );
}

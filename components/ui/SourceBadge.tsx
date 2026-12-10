import { theme } from "@/lib/theme";

interface SourceBadgeProps {
  type: "본문" | "주석" | "AI 요약" | "AI 초안" | "AI 제안" | "여러 견해 있음";
}

export function SourceBadge({ type }: SourceBadgeProps) {
  const badgeConfig = {
    "본문": {
      bg: theme.colors.successBg,
      color: theme.colors.success,
    },
    "주석": {
      bg: theme.colors.primaryTint,
      color: theme.colors.primary,
    },
    "AI 요약": {
      bg: theme.colors.warningBg,
      color: theme.colors.warning,
    },
    "AI 초안": {
      bg: theme.colors.warningBg,
      color: theme.colors.warning,
    },
    "AI 제안": {
      bg: theme.colors.warningBg,
      color: theme.colors.warning,
    },
    "여러 견해 있음": {
      bg: theme.colors.neutralBadgeBg,
      color: theme.colors.neutralBadge,
    },
  };

  const config = badgeConfig[type];

  return (
    <span
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: theme.borderRadius.sm,
        background: config.bg,
        color: config.color,
        fontSize: "12px",
        fontWeight: 500,
        whiteSpace: "nowrap",
      }}
    >
      ✓ {type}
    </span>
  );
}

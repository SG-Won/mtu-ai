import { theme } from "@/lib/theme";

interface ChipProps {
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "default" | "category";
}

export function Chip({
  selected = false,
  onClick,
  children,
  variant = "default",
}: ChipProps) {
  if (variant === "category") {
    // Category chips (경건, 실천, 학문)
    return (
      <span
        style={{
          display: "inline-block",
          padding: "4px 10px",
          borderRadius: theme.borderRadius.sm,
          background: selected ? theme.colors.primary : "transparent",
          color: selected ? theme.colors.surface : theme.colors.text,
          fontSize: "12px",
          fontWeight: 500,
          border: `1px solid ${selected ? theme.colors.primary : theme.colors.border}`,
          cursor: onClick ? "pointer" : "default",
        }}
        onClick={onClick}
      >
        {children}
      </span>
    );
  }

  // Default chips (필터, 예시)
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-block",
        padding: "8px 12px",
        borderRadius: theme.borderRadius.md,
        background: selected ? theme.colors.primary : theme.colors.surface,
        color: selected ? theme.colors.surface : theme.colors.text,
        fontSize: "13px",
        fontWeight: 500,
        border: `1px solid ${selected ? theme.colors.primary : theme.colors.border}`,
        cursor: "pointer",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        if (!selected) {
          e.currentTarget.style.background = theme.colors.surfaceSoft;
        }
      }}
      onMouseLeave={(e) => {
        if (!selected) {
          e.currentTarget.style.background = theme.colors.surface;
        }
      }}
    >
      {children}
    </button>
  );
}

import { AlertCircle, Info } from "lucide-react";
import { theme } from "@/lib/theme";

interface NoticeProps {
  variant: "info" | "warning";
  title?: string;
  children: React.ReactNode;
}

export function Notice({ variant, title, children }: NoticeProps) {
  const isWarning = variant === "warning";
  const borderColor = isWarning ? theme.colors.warningBorder : theme.colors.primary;
  const bgColor = isWarning ? theme.colors.warningBg : theme.colors.primaryTint;
  const icon = isWarning ? (
    <AlertCircle size={18} style={{ color: theme.colors.warning, flex: "none" }} />
  ) : (
    <Info size={18} style={{ color: theme.colors.primary, flex: "none" }} />
  );

  return (
    <div
      style={{
        display: "flex",
        gap: theme.spacing.md,
        padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: theme.borderRadius.md,
      }}
    >
      <div style={{ marginTop: "2px" }}>{icon}</div>
      <div>
        {title && (
          <div
            style={{
              fontWeight: 600,
              marginBottom: theme.spacing.sm,
              color: theme.colors.text,
              fontSize: "14px",
            }}
          >
            {title}
          </div>
        )}
        <div
          style={{
            fontSize: "14px",
            lineHeight: 1.6,
            color: theme.colors.text,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

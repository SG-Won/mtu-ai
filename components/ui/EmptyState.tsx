import { LucideIcon } from "lucide-react";
import { theme } from "@/lib/theme";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
}

export function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: `${theme.spacing["2xl"]} ${theme.spacing.lg}`,
        textAlign: "center",
      }}
    >
      <div
        style={{
          marginBottom: theme.spacing.lg,
          padding: theme.spacing.lg,
          background: theme.colors.primaryTint,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon size={32} color={theme.colors.primary} />
      </div>
      <h3
        style={{
          margin: 0,
          fontSize: "16px",
          fontWeight: 500,
          color: theme.colors.text,
          marginBottom: theme.spacing.sm,
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: theme.colors.textMuted,
            lineHeight: 1.6,
            maxWidth: "300px",
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

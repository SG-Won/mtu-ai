import Link from "next/link";
import { theme } from "@/lib/theme";

interface PageBannerProps {
  pageName: string;
  title: string;
  description?: string;
  category?: "경건" | "실천" | "학문";
}

export function PageBanner({
  pageName,
  title,
  description,
  category,
}: PageBannerProps) {
  const categoryColors = {
    경건: { color: "#157A38", bg: "#E7F6EC" },
    실천: { color: "#157A38", bg: "#E7F6EC" },
    학문: { color: "#9A5B00", bg: "#FEF3E0" },
  };

  const catColor = category ? categoryColors[category] : null;

  return (
    <div
      style={{
        background: theme.colors.primaryDeep,
        color: theme.colors.surface,
        padding: `32px ${theme.spacing.xl}`,
        position: "relative",
        overflow: "hidden",
        borderRadius: theme.borderRadius.md,
      }}
    >
      {/* Decorative circles and cross */}
      <svg
        style={{
          position: "absolute",
          top: "16px",
          right: "32px",
          width: "120px",
          height: "120px",
          opacity: 0.08,
        }}
        aria-hidden="true"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="1" />
        <circle cx="70" cy="50" r="25" stroke="currentColor" strokeWidth="1" />
        <circle cx="90" cy="20" r="15" stroke="currentColor" strokeWidth="1" />
        <line x1="60" y1="10" x2="60" y2="80" stroke="currentColor" strokeWidth="1" />
        <line x1="30" y1="45" x2="90" y2="45" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Breadcrumb */}
        <div
          style={{
            fontSize: "12px",
            color: theme.colors.onDeepMuted,
            marginBottom: theme.spacing.md,
          }}
        >
          <Link
            href="/"
            style={{
              color: theme.colors.onDeepMuted,
              textDecoration: "none",
              borderBottom: `1px solid ${theme.colors.lineOnDeep}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderBottomColor = "transparent";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderBottomColor = theme.colors.lineOnDeep;
            }}
          >
            홈
          </Link>
          {" / "}
          <span>{pageName}</span>
        </div>

        {/* Title & Category */}
        <div style={{ marginBottom: theme.spacing.md }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: theme.spacing.md,
              marginBottom: theme.spacing.sm,
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "32px",
                fontWeight: 600,
                color: theme.colors.surface,
              }}
            >
              {title}
            </h1>
            {category && catColor && (
              <span
                style={{
                  display: "inline-block",
                  padding: "4px 10px",
                  borderRadius: theme.borderRadius.sm,
                  background: catColor.bg,
                  color: catColor.color,
                  fontSize: "12px",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        {description && (
          <p
            style={{
              margin: 0,
              fontSize: "15px",
              lineHeight: 1.6,
              color: theme.colors.onDeepMutedAlt,
            }}
          >
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

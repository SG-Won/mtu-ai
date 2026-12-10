import { theme } from "@/lib/theme";

export function AppFooter() {
  return (
    <footer
      style={{
        background: theme.colors.primaryDeep,
        color: theme.colors.surface,
        padding: `${theme.spacing["2xl"]} ${theme.spacing.xl}`,
        borderTop: `1px solid ${theme.colors.border}`,
        marginTop: "auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: theme.spacing["2xl"],
          maxWidth: "1200px",
          margin: "0 auto",
          marginBottom: theme.spacing.xl,
        }}
      >
        {/* Company Info */}
        <div>
          <h3
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              fontWeight: 600,
              color: theme.colors.surface,
            }}
          >
            감신 AI
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: 1.6,
              color: theme.colors.onDeepMuted,
            }}
          >
            경건·학문·실천
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              fontWeight: 600,
              color: theme.colors.surface,
            }}
          >
            문의
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              color: theme.colors.onDeepMuted,
            }}
          >
            감리교신학대학교 AI 연구팀
          </p>
        </div>

        {/* Legal */}
        <div>
          <h3
            style={{
              margin: "0 0 12px",
              fontSize: "14px",
              fontWeight: 600,
              color: theme.colors.surface,
            }}
          >
            법적 고지
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              lineHeight: 1.6,
              color: theme.colors.onDeepMuted,
            }}
          >
            이 서비스는 조사·학습·준비를 돕는 보조 도구입니다.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div
        style={{
          borderTop: `1px solid ${theme.colors.lineOnDeep}`,
          paddingTop: theme.spacing.lg,
          textAlign: "center",
          fontSize: "12px",
          color: theme.colors.onDeepMuted,
        }}
      >
        © 2026 Gamsin AI Research Lab. All rights reserved.
      </div>
    </footer>
  );
}

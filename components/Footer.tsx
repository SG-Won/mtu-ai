import { theme } from "@/lib/theme";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: `1px solid ${theme.colors.border}`,
        paddingTop: theme.spacing.xl,
        display: "flex",
        flexWrap: "wrap",
        gap: `${theme.spacing.xl} 48px`,
        fontSize: "13px",
        color: theme.colors.textSecondary,
      }}
    >
      <div>
        <p style={{ margin: 0, fontWeight: 600, color: theme.colors.text }}>
          감신 AI
        </p>
        <p style={{ margin: `${theme.spacing.sm} 0 0` }}>경건·학문·실천</p>
      </div>
      <div>
        <p style={{ margin: 0, fontWeight: 500, color: theme.colors.text }}>
          주의사항
        </p>
        <p style={{ margin: `${theme.spacing.sm} 0 0` }}>
          AI 초안은 묵상과 준비를 돕는 자료입니다.
        </p>
      </div>
      <div>
        <p style={{ margin: 0, fontWeight: 500, color: theme.colors.text }}>
          문의
        </p>
        <p style={{ margin: `${theme.spacing.sm} 0 0` }}>
          감리교신학대학교 AI 연구팀
        </p>
      </div>
      <p style={{ margin: "0 0 0 auto", alignSelf: "flex-end", fontSize: "12px" }}>
        © 2026 Gamsin AI Research Lab. All rights reserved.
      </p>
    </footer>
  );
}

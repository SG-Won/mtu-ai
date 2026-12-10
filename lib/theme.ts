export const theme = {
  colors: {
    background: "#F4F6FA",
    header: "#2C3345",
    primary: "#3563D9",
    success: "#1A8F43",
    warning: "#F5A623",
    text: "#2B2F3A",
    textSecondary: "#5B6275",
    textTertiary: "#687083",
    border: "#E6E9EF",
    borderLight: "#EEF0F4",
    cardBg: "#FFFFFF",
    hoverBg: "#F8F9FB",

    // Brand colors
    blue: {
      light: "#EAF0FD",
      primary: "#3563D9",
      dark: "#2A55C4",
    },
    green: {
      light: "#E7F6EC",
      primary: "#1A8F43",
      dark: "#157A38",
    },
    orange: {
      light: "#FEF3E0",
      primary: "#F5A623",
      dark: "#9A5B00",
    },
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    "2xl": "32px",
  },
  borderRadius: {
    sm: "4px",
    md: "6px",
    lg: "8px",
  },
};

export type Theme = typeof theme;

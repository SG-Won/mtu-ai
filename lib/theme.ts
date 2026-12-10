export const theme = {
  colors: {
    // Primary brand color (Piety)
    primary: "#743393",
    primaryHover: "#5A2673",
    primaryDeep: "#3E1A50",
    primaryTint: "#F3EBF7",

    // On deep muted (보조 글자)
    onDeepMuted: "#DCCBE6",
    onDeepMutedAlt: "#E9DDF0",
    lineOnDeep: "#B79AC8",

    // Page background & surfaces
    background: "#F7F5F9",
    surface: "#FFFFFF",
    surfaceSoft: "#FAF8FB",

    // Borders
    border: "#ECE6F0",
    borderAlt: "#E9E4EE",
    borderList: "#F1EDF4",
    borderLight: "#F1EDF4",
    inputBorder: "#DCD5E3",

    // Text
    text: "#2B2F3A",
    textMuted: "#5B6275",
    textMutedAlt: "#687083",
    textSecondary: "#5B6275",
    textTertiary: "#687083",

    // States
    success: "#157A38",
    successBg: "#E7F6EC",
    successDeep: "#1A8F43",

    warning: "#9A5B00",
    warningBg: "#FEF3E0",
    warningBorder: "#F5A623",

    neutralBadge: "#4B5263",
    neutralBadgeBg: "#ECE7F0",

    // Header
    header: "#FFFFFF",

    // Legacy color groups
    blue: {
      light: "#EAF0FD",
      primary: "#743393",
      dark: "#5A2673",
    },
    green: {
      light: "#E7F6EC",
      primary: "#157A38",
      dark: "#157A38",
    },
    orange: {
      light: "#FEF3E0",
      primary: "#F5A623",
      dark: "#9A5B00",
    },

    // Legacy support
    cardBg: "#FFFFFF",
    hoverBg: "#FAF8FB",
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
    md: "8px",
    lg: "8px",
  },

  // Shadows
  shadow: {
    card: "0 1px 2px rgba(62, 26, 80, 0.04), 0 8px 24px rgba(62, 26, 80, 0.05)",
  },
};

export type Theme = typeof theme;

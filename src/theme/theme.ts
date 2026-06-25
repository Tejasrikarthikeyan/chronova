export const theme = {
  colors: {
    primary: '#6C63FF',       // Deep violet - confidence & authority
    secondary: '#00D4AA',     // Teal - growth & clarity
    accent: '#FF6B6B',        // Coral - energy & urgency
    background: '#0F0E1A',    // Near-black - stage/spotlight feel
    surface: '#1C1B2E',       // Card background
    surfaceAlt: '#252438',    // Elevated surface
    text: '#F0EEF8',          // Warm white
    textMuted: '#8B89A8',     // Muted purple-grey
    textDim: '#4A4860',       // Very dim
    success: '#4ECDC4',       // Teal green
    warning: '#FFE66D',       // Yellow
    danger: '#FF6B6B',        // Red
    border: '#2E2C45',        // Subtle border
    gradient1: '#6C63FF',
    gradient2: '#9B5DE5',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 20,
    xl: 28,
    full: 999,
  },
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22,
    xxl: 28,
    display: 36,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
  },
};

export type Theme = typeof theme;
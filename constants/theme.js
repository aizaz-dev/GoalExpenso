/**
 * Application Constants
 * Centralized constants for the entire application
 */

export const COLORS = {
  // Primary Brand Colors
  primary: "#00C4A7",
  primaryDark: "#00A08C",
  primaryLight: "#C0F3EC",
  primaryLighter: "#E0F7F5",
  
  // Semantic Colors
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",
  
  // Background Colors
  background: "#F8FAF9",
  backgroundDark: "#1A1A1A",
  surface: "#FFFFFF",
  surfaceSecondary: "#F9F9F9",
  
  // Text Colors
  text: "#1A1A1A",
  textSecondary: "#666666",
  textMuted: "#999999",
  textDisabled: "#CCCCCC",
  
  // Border Colors
  border: "#E0E0E0",
  borderLight: "#F0F0F0",
  borderDark: "#D0D0D0",
  
  // Overlay
  overlay: "rgba(0, 0, 0, 0.5)",
  overlayLight: "rgba(0, 0, 0, 0.3)",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
};

export const FONT_WEIGHTS = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
};

export const BORDER_RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 30,
  round: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 16,
  },
};

export const SCREEN_PADDING = SPACING.lg;

export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};





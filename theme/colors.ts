export const palette = {
  black: "#0A0A0A",
  slate: "#495365",
  success: "#40C593",
  success2: "#25C562",
  pending: "#F17A2A",
  dark: "#020617",
  white: "#FFFFFF",
  background: "#F8F9FC",
  transparent: "transparent",
};

export type SemanticColors = {
  white: string;
  background: string;
  surface: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  success: string;
  successAlt: string;
  pending: string;
};

export const lightColors: SemanticColors = {
  white: palette.white,
  background: palette.background,
  surface: "#F7F9FC",
  text: palette.black,
  mutedText: palette.slate,
  border: "#E5E7EB",
  primary: palette.slate,
  success: palette.success,
  successAlt: palette.success2,
  pending: palette.pending,
};

export const darkColors: SemanticColors = {
  white: palette.white,
  background: palette.dark,
  surface: "#0B1220",
  text: "#F8FAFC",
  mutedText: "#94A3B8",
  border: "#1F2937",
  primary: palette.slate,
  success: palette.success,
  successAlt: palette.success2,
  pending: palette.pending,
};

export type Spacing = {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
};

export const spacing: Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export type Radii = {
  sm: number;
  md: number;
  lg: number;
  full: number;
};

export const radii: Radii = {
  sm: 6,
  md: 10,
  lg: 14,
  full: 999,
};

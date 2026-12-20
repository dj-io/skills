import * as stylex from "@stylexjs/stylex";

/** The OS's own faces, so the app reads as native on each platform and ships no font files. */
export const fontFamily = stylex.defineVars({
  sans: "system-ui, -apple-system, \"Segoe UI\", Roboto, Ubuntu, sans-serif",
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, \"Liberation Mono\", monospace",
});

/** Fluid scale: each step clamps between a mobile and a desktop size. */
export const fontSize = stylex.defineVars({
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)",
  xl: "clamp(1.375rem, 1.2rem + 0.75vw, 1.75rem)",
  xxl: "clamp(1.75rem, 1.4rem + 1.5vw, 2.5rem)",
  display: "clamp(2.5rem, 1.8rem + 3vw, 4rem)",
  /** The page's own headline, a step above display. */
  hero: "clamp(2.75rem, 1.95rem + 3.4vw, 4.5rem)",
});

/** Font weights, regular to bold. */
export const fontWeight = stylex.defineVars({
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
});

/** Line heights, from tight, for large headings, to relaxed, for long copy. */
export const lineHeight = stylex.defineVars({
  tight: "1.05",
  snug: "1.25",
  normal: "1.5",
  relaxed: "1.7",
});

/** Tracking: tight for large headings, wide for small caps and mono labels. */
export const letterSpacing = stylex.defineVars({
  tight: "-0.03em",
  snug: "-0.015em",
  wide: "0.06em",
});

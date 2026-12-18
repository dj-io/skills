import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

/**
 * Semantic roles, not a palette. Components read `color.ink`, never a raw value.
 * Light: white page, warm light-grey cards, black and grey type, a sage green
 * accent used sparingly (badges, highlights). Dark: the same roles in black and grey.
 */
export const color = stylex.defineVars({
  canvas: { default: "oklch(100% 0 0)", [DARK]: "oklch(14.5% 0.003 85)" },
  surface: { default: "oklch(97.4% 0.004 85)", [DARK]: "oklch(18.5% 0.004 85)" },
  surfaceRaised: { default: "oklch(94.4% 0.005 85)", [DARK]: "oklch(23% 0.005 85)" },

  ink: { default: "oklch(19% 0.005 85)", [DARK]: "oklch(95% 0.004 85)" },
  inkMuted: { default: "oklch(47% 0.005 85)", [DARK]: "oklch(74% 0.004 85)" },
  inkSubtle: { default: "oklch(51.5% 0.004 85)", [DARK]: "oklch(63% 0.004 85)" },

  line: { default: "oklch(92% 0.004 85)", [DARK]: "oklch(25% 0.004 85)" },
  lineStrong: { default: "oklch(86% 0.005 85)", [DARK]: "oklch(34% 0.005 85)" },

  /** Sage green (#5D8265), for small moments of emphasis. */
  accent: { default: "oklch(57% 0.061 150.8)", [DARK]: "oklch(72% 0.07 150.8)" },
  accentInk: { default: "oklch(100% 0 0)", [DARK]: "oklch(15% 0.01 150.8)" },
  accentSoft: { default: "oklch(94.5% 0.022 150.8)", [DARK]: "oklch(27% 0.035 150.8)" },
  /** A muted red for what's taken away: a removed line in a diff, a failed step. */
  negative: { default: "oklch(55% 0.13 25)", [DARK]: "oklch(72% 0.12 25)" },
  negativeSoft: { default: "oklch(95.5% 0.025 25)", [DARK]: "oklch(28% 0.045 25)" },
  /** A warm ochre for what needs care: a warning's icon, on its wash, a cream barely warmer than the surface. */
  caution: { default: "oklch(50% 0.08 78)", [DARK]: "oklch(80% 0.09 85)" },
  cautionSoft: { default: "oklch(97.2% 0.012 88)", [DARK]: "oklch(21% 0.012 85)" },

  /** Solid fill that contrasts with the canvas: primary buttons. */
  inverse: { default: "oklch(21% 0.005 85)", [DARK]: "oklch(94% 0.004 85)" },
  inverseInk: { default: "oklch(100% 0 0)", [DARK]: "oklch(15% 0.003 85)" },
  __COLOR_TOKENS__

  focus: { default: "oklch(57% 0.061 150.8)", [DARK]: "oklch(72% 0.07 150.8)" },
});

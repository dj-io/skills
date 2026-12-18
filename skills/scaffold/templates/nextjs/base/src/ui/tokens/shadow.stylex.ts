import * as stylex from "@stylexjs/stylex";

const DARK = "@media (prefers-color-scheme: dark)";

/** Drop shadows for a raised card and a floating panel: deeper on a dark page, where a card also takes a faint highlight along its top. */
export const shadow = stylex.defineVars({
  card: {
    default: "0 1px 2px oklch(20% 0.01 85 / 0.04), 0 8px 24px oklch(20% 0.01 85 / 0.06)",
    [DARK]: "0 1px 0 oklch(100% 0 0 / 0.04) inset, 0 12px 32px oklch(0% 0 0 / 0.5)",
  },
  float: {
    default: "0 24px 64px oklch(20% 0.01 85 / 0.16)",
    [DARK]: "0 24px 64px oklch(0% 0 0 / 0.6)",
  },
});

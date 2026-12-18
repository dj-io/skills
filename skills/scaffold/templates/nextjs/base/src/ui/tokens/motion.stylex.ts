import * as stylex from "@stylexjs/stylex";

/**
 * CSS transitions only (hover, focus, color). JS-driven animation reads
 * src/ui/motion/transition.ts, because Motion cannot read CSS variables.
 */
export const duration = stylex.defineVars({
  fast: "160ms",
  __DURATIONS__
});

/** Curves for CSS transitions, mirrored in `ui/motion/transition.ts`. */
export const easing = stylex.defineVars({
  standard: "cubic-bezier(0.2, 0, 0, 1)",
  __EASINGS__
});

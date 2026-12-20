import * as stylex from "@stylexjs/stylex";

/**
 * CSS transitions (hover, focus, colour). JS-driven animation can't read CSS
 * variables, so it keeps its own copy of these values beside it.
 */
export const duration = stylex.defineVars({
  fast: "160ms",
});

/** Curves for CSS transitions. */
export const easing = stylex.defineVars({
  standard: "cubic-bezier(0.2, 0, 0, 1)",
});

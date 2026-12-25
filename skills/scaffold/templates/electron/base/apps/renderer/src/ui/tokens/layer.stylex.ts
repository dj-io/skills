import * as stylex from "@stylexjs/stylex";

/** Stacking order for things laid over the page, lowest first. */
export const layer = stylex.defineConsts({
  /** A bar stuck to the top of the window: what scrolls under it passes beneath it. */
  header: 10,
});

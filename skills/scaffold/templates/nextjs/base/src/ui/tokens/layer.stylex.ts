import * as stylex from "@stylexjs/stylex";

/** Stacking order for things laid over the page, lowest first. */
export const layer = stylex.defineConsts({
  /** The sticky site header: what scrolls under it passes beneath it. */
  header: 10,
  __LAYERS__
});

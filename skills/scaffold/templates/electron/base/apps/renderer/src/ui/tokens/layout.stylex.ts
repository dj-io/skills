import * as stylex from "@stylexjs/stylex";

/** The window's column: the gutter at the window's edges, and the widest the content may run. */
export const layout = stylex.defineVars({
  gutter: "clamp(16px, 4vw, 32px)",
  contentMax: "880px",
});

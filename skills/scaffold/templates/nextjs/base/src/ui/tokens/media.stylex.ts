import * as stylex from "@stylexjs/stylex";

/**
 * Compile-time constants: inlined into every rule, never emitted as variables.
 * Mobile first. Use as a condition key: `{ default: x, [media.md]: y }`.
 */
export const media = stylex.defineConsts({
  __MEDIA__
  md: "@media (min-width: 900px)",
  lg: "@media (min-width: 1200px)",
});

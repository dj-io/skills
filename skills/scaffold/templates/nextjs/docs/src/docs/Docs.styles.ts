import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Where the side columns stick, in px: clear of the sticky header (61px) with a little air. */
const STICKY_TOP = 72;

/**
 * The article alone on a phone; the page list beside it from `md`; the
 * headings on the right from `lg`. The side columns stick under the header,
 * no taller than the screen. A page with no headings column (the overview)
 * runs across both.
 */
export const styles = stylex.create({
  shell: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [media.md]: "232px minmax(0, 1fr)",
      [media.lg]: "232px minmax(0, 1fr) 200px",
    },
    columnGap: { default: space.none, [media.md]: space.xxl },
  },
  side: {
    position: "sticky",
    top: STICKY_TOP,
    alignSelf: "start",
    maxHeight: `calc(100vh - ${STICKY_TOP}px)`,
  },
  sidebar: { display: { default: "none", [media.md]: "block" } },
  toc: { display: { default: "none", [media.lg]: "block" } },
  main: { minWidth: 0 },
  wide: { gridColumn: { default: "auto", [media.lg]: "span 2" } },
});

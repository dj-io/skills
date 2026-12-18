import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily } from "@/ui/tokens/typography.stylex";

/** The page's `<body>`: the canvas, in ink, in the sans face, so everything on the page inherits them. */
export function Body({ children }: { children: ReactNode }) {
  return <body {...stylex.props(styles.root)}>{children}</body>;
}

const styles = stylex.create({
  root: {
    backgroundColor: color.canvas,
    color: color.ink,
    fontFamily: fontFamily.sans,
  },
});

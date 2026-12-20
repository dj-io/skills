import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@renderer/ui/tokens/color.stylex";
import { fontFamily } from "@renderer/ui/tokens/typography.stylex";

/** The window's ground: fills it with the canvas, in ink, in the sans face, so everything in it inherits them. */
export function Page({ children }: { children: ReactNode }) {
  return <div {...stylex.props(styles.root)}>{children}</div>;
}

const styles = stylex.create({
  root: {
    minHeight: "100vh",
    backgroundColor: color.canvas,
    color: color.ink,
    fontFamily: fontFamily.sans,
  },
});

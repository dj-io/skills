import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, letterSpacing } from "@/ui/tokens/typography.stylex";

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof toneStyles;
  xstyle?: stylex.StyleXStyles;
};

/** Monospace kicker above a heading. */
export function Eyebrow({ children, tone = "muted", xstyle }: EyebrowProps) {
  return <p {...stylex.props(styles.root, toneStyles[tone], xstyle)}>{children}</p>;
}

const styles = stylex.create({
  root: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
  },
});

const toneStyles = stylex.create({
  muted: { color: color.inkMuted },
  accent: { color: color.accent },
});

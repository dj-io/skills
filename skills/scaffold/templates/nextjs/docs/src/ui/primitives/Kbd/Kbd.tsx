import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Box } from "@/ui/primitives/Box/Box";
import { color } from "@/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing } from "@/ui/tokens/typography.stylex";

type KbdProps = {
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** A key, as a shortcut names it (⌘K, Esc, ↵): a small keycap in the mono face. */
export function Kbd({ children, xstyle }: KbdProps) {
  return (
    <Box as="kbd" height={20} paddingInline="xxs" radius="sm" fill="surface" border="line" xstyle={[styles.key, xstyle]}>
      {children}
    </Box>
  );
}

const styles = stylex.create({
  key: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 20,
    color: color.inkMuted,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.wide,
    lineHeight: 1,
    whiteSpace: "nowrap",
  },
});

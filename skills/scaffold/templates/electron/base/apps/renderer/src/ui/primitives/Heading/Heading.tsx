import * as stylex from "@stylexjs/stylex";

import { Box, type BoxProps } from "@renderer/ui/primitives/Box/Box";

import { color } from "@renderer/ui/tokens/color.stylex";
import {
  fontFamily,
  fontSize,
  fontWeight,
  letterSpacing,
  lineHeight,
} from "@renderer/ui/tokens/typography.stylex";

type HeadingProps = Omit<BoxProps<"h2">, "as"> & {
  /** Document outline. Independent of how big it looks. */
  level: 1 | 2 | 3 | 4;
  /** Visual size. Defaults to the size that matches `level`. */
  size?: keyof typeof sizeStyles;
};

const defaultSize = { 1: "xl", 2: "lg", 3: "md", 4: "sm" } as const;

/** Section and page titles on a `Box`. `level` sets semantics, `size` sets appearance. */
export function Heading({ level, size = defaultSize[level], xstyle, ...props }: HeadingProps) {
  return <Box {...(props as BoxProps<"h2">)} as={`h${level}`} xstyle={[styles.root, sizeStyles[size], xstyle]} />;
}

const styles = stylex.create({
  root: {
    color: color.ink,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
  },
});

const sizeStyles = stylex.create({
  hero: {
    fontSize: fontSize.hero,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  display: {
    fontSize: fontSize.display,
    lineHeight: lineHeight.tight,
    letterSpacing: letterSpacing.tight,
  },
  xl: { fontSize: fontSize.xxl, lineHeight: lineHeight.tight, letterSpacing: letterSpacing.tight },
  lg: { fontSize: fontSize.xl, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  md: { fontSize: fontSize.lg, lineHeight: lineHeight.snug, letterSpacing: letterSpacing.snug },
  sm: { fontSize: fontSize.md, lineHeight: lineHeight.snug },
});

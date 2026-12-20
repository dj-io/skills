import * as stylex from "@stylexjs/stylex";

import { Box, type BoxElement, type BoxProps } from "@renderer/ui/primitives/Box/Box";
import { color } from "@renderer/ui/tokens/color.stylex";
import { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } from "@renderer/ui/tokens/typography.stylex";

type TextProps<E extends BoxElement> = BoxProps<E> & {
  /** Sets the type: its size, and the line height that suits it. Leave it out to keep the type around it. */
  size?: keyof typeof sizeStyles;
  tone?: keyof typeof toneStyles;
  weight?: keyof typeof weightStyles;
  /** Line height, in place of the one its `size` brings; `inherit` keeps the line height around it. */
  leading?: keyof typeof leadingStyles;
  /** Letter spacing: `tight` and `snug` for large type and marks, `wide` for small labels. */
  tracking?: keyof typeof trackingStyles;
  /** In the mono face, ligatures off, as code and IDs are. */
  mono?: boolean;
  /** Small caps label: upper case, tracked out. */
  caps?: boolean;
  align?: keyof typeof alignStyles;
  /** Kept to one line, cut with an ellipsis. */
  truncate?: boolean;
  /** Cut with an ellipsis after this many lines. */
  clamp?: keyof typeof clampStyles;
  /** Kept to one line, never cut. */
  nowrap?: boolean;
  /** Whitespace kept as written, as in code. */
  pre?: boolean;
  /** Struck through and faded: taken away. */
  struck?: boolean;
};

/**
 * Text on a `Box`. Every style is opt-in: what is not given comes from around
 * it, so a `Text` inside a mono row stays mono. Give it a `size` to set the
 * type; headings use `Heading`.
 */
export function Text<E extends BoxElement = "p">({
  as,
  size,
  tone,
  weight,
  leading,
  tracking,
  mono = false,
  caps = false,
  align,
  truncate = false,
  clamp,
  nowrap = false,
  pre = false,
  struck = false,
  xstyle,
  ...props
}: TextProps<E>) {
  return (
    <Box
      as={(as ?? "p") as E}
      {...(props as BoxProps<E>)}
      xstyle={[
        size && sizeStyles[size],
        tone && toneStyles[tone],
        weight && weightStyles[weight],
        leading && leadingStyles[leading],
        tracking && trackingStyles[tracking],
        mono && styles.mono,
        caps && styles.caps,
        align && alignStyles[align],
        truncate && styles.truncate,
        clamp && clampStyles[clamp],
        nowrap && styles.nowrap,
        pre && styles.pre,
        struck && styles.struck,
        xstyle,
      ]}
    />
  );
}

const styles = stylex.create({
  mono: { fontFamily: fontFamily.mono, fontFeatureSettings: '"liga" 0' },
  caps: { textTransform: "uppercase", letterSpacing: letterSpacing.wide },
  truncate: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  nowrap: { whiteSpace: "nowrap" },
  pre: { whiteSpace: "pre" },
  struck: { textDecorationLine: "line-through", opacity: 0.7 },
});

const sizeStyles = stylex.create({
  xs: { fontSize: fontSize.xs, lineHeight: lineHeight.normal },
  sm: { fontSize: fontSize.sm, lineHeight: lineHeight.normal },
  md: { fontSize: fontSize.md, lineHeight: lineHeight.normal },
  lg: { fontSize: fontSize.lg, lineHeight: lineHeight.relaxed },
});

const toneStyles = stylex.create({
  ink: { color: color.ink },
  muted: { color: color.inkMuted },
  subtle: { color: color.inkSubtle },
  accent: { color: color.accent },
  negative: { color: color.negative },
  caution: { color: color.caution },
  inverse: { color: color.inverseInk },
});

const weightStyles = stylex.create({
  regular: { fontWeight: fontWeight.regular },
  medium: { fontWeight: fontWeight.medium },
  semibold: { fontWeight: fontWeight.semibold },
  bold: { fontWeight: fontWeight.bold },
});

const clampStyles = stylex.create({
  2: { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, overflow: "hidden" },
  3: { display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 3, overflow: "hidden" },
});

const alignStyles = stylex.create({
  start: { textAlign: "start" },
  center: { textAlign: "center" },
  end: { textAlign: "end" },
});

const leadingStyles = stylex.create({
  tight: { lineHeight: lineHeight.tight },
  normal: { lineHeight: lineHeight.normal },
  relaxed: { lineHeight: lineHeight.relaxed },
  inherit: { lineHeight: "inherit" },
});

const trackingStyles = stylex.create({
  tight: { letterSpacing: letterSpacing.tight },
  snug: { letterSpacing: letterSpacing.snug },
  wide: { letterSpacing: letterSpacing.wide },
});

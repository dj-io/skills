import * as stylex from "@stylexjs/stylex";

import { Box, type BoxElement, type BoxProps } from "@renderer/ui/primitives/Box/Box";
import { space } from "@renderer/ui/tokens/space.stylex";

type StackProps<E extends BoxElement> = BoxProps<E> & {
  direction?: keyof typeof directionStyles;
  gap?: keyof typeof gapStyles;
  align?: keyof typeof alignStyles;
  justify?: keyof typeof justifyStyles;
  wrap?: boolean;
  /** Flows inline with the text around it, as a chip or a label with its icon does. */
  inline?: boolean;
};

/** Flex layout on a `Box`: a column by default, or a row, spaced by a token gap. */
export function Stack<E extends BoxElement = "div">({
  direction = "column",
  gap = "md",
  align,
  justify,
  wrap = false,
  inline = false,
  xstyle,
  ...props
}: StackProps<E>) {
  return (
    <Box
      {...(props as BoxProps<E>)}
      xstyle={[
        inline ? styles.inline : styles.root,
        directionStyles[direction],
        gapStyles[gap],
        align && alignStyles[align],
        justify && justifyStyles[justify],
        wrap && styles.wrap,
        xstyle,
      ]}
    />
  );
}

const styles = stylex.create({
  root: { display: "flex", minWidth: 0 },
  inline: { display: "inline-flex", minWidth: 0 },
  wrap: { flexWrap: "wrap" },
});

const directionStyles = stylex.create({
  row: { flexDirection: "row" },
  column: { flexDirection: "column" },
});

const gapStyles = stylex.create({
  none: { gap: space.none },
  xxs: { gap: space.xxs },
  xs: { gap: space.xs },
  sm: { gap: space.sm },
  md: { gap: space.md },
  lg: { gap: space.lg },
  xl: { gap: space.xl },
  xxl: { gap: space.xxl },
  xxxl: { gap: space.xxxl },
});

const alignStyles = stylex.create({
  start: { alignItems: "flex-start" },
  center: { alignItems: "center" },
  end: { alignItems: "flex-end" },
  stretch: { alignItems: "stretch" },
  baseline: { alignItems: "baseline" },
});

const justifyStyles = stylex.create({
  start: { justifyContent: "flex-start" },
  center: { justifyContent: "center" },
  end: { justifyContent: "flex-end" },
  between: { justifyContent: "space-between" },
});

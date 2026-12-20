import * as stylex from "@stylexjs/stylex";

import { Box, type BoxElement, type BoxProps } from "@renderer/ui/primitives/Box/Box";
import { layout } from "@renderer/ui/tokens/layout.stylex";

/** The page's column on a `Box`: centred, no wider than the content may run, the gutter kept at the screen's edges. Everything on the page lines up on it. */
export function Column<E extends BoxElement = "div">({ xstyle, ...props }: BoxProps<E>) {
  return <Box {...(props as BoxProps<E>)} xstyle={[styles.root, xstyle]} />;
}

const styles = stylex.create({
  root: {
    width: "100%",
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
});

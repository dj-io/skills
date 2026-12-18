import * as stylex from "@stylexjs/stylex";

import { Box, type BoxElement, type BoxProps } from "@/ui/primitives/Box/Box";

/** Present for assistive tech and the keyboard, unseen on the page: a label, or a control a figure stands in for. */
export function VisuallyHidden<E extends BoxElement = "span">({ as, xstyle, ...props }: BoxProps<E>) {
  return <Box {...(props as BoxProps<E>)} as={(as ?? "span") as E} xstyle={[styles.hidden, xstyle]} />;
}

const styles = stylex.create({
  hidden: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" },
});

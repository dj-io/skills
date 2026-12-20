import type { ReactNode } from "react";
import { Radio } from "@base-ui/react/radio";
import * as stylex from "@stylexjs/stylex";

import { color } from "@renderer/ui/tokens/color.stylex";
import { duration, easing } from "@renderer/ui/tokens/motion.stylex";
import { radius } from "@renderer/ui/tokens/radius.stylex";
import { shadow } from "@renderer/ui/tokens/shadow.stylex";
import { space } from "@renderer/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@renderer/ui/tokens/typography.stylex";

type SegmentedOptionProps = {
  value: string;
  /** Whether it is the option chosen: raised on the canvas, in ink. */
  selected: boolean;
  children: ReactNode;
};

/** One option of a <SegmentedControl>. */
export function SegmentedOption({ value, selected, children }: SegmentedOptionProps) {
  return (
    <Radio.Root value={value} {...stylex.props(styles.root, selected && styles.selected)}>
      {children}
    </Radio.Root>
  );
}

const styles = stylex.create({
  root: {
    height: 28,
    paddingInline: space.md,
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    cursor: "default",
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
  selected: {
    backgroundColor: color.canvas,
    color: color.ink,
    boxShadow: shadow.card,
  },
});

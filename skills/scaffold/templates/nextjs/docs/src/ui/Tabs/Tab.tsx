"use client";

import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";

import { useTabs } from "@/ui/Tabs/useTabs";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type TabProps = {
  value: string;
  tone?: keyof typeof toneStyles;
  /** Its accessible name, when its content alone doesn't say it (an icon with a hidden label). */
  label?: string;
  children: ReactNode;
};

/** One option in a <TabList>. The selected tab is the only one in the tab order. */
export function Tab({ value, tone = "default", label, children }: TabProps) {
  const selected = useTabs() === value;
  return (
    <BaseTabs.Tab value={value} aria-label={label} {...stylex.props(styles.root, toneStyles[tone], selected && selectedStyles[tone])}>
      {children}
    </BaseTabs.Tab>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    height: 26,
    paddingInline: space.sm,
    borderRadius: radius.pill,
    fontFamily: fontFamily.sans,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});

const toneStyles = stylex.create({
  default: { color: { default: color.inkMuted, ":hover": color.ink } },
  cells: {
    height: "100%",
    gap: space.xs,
    paddingInline: { default: space.md, [media.sm]: space.lg },
    borderRadius: 0,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    backgroundColor: color.surface,
    color: { default: color.inkSubtle, ":hover": color.ink },
  },
});

const selectedStyles = stylex.create({
  default: { backgroundColor: color.canvas, color: color.ink, boxShadow: `0 0 0 1px ${color.line}` },
  cells: { backgroundColor: color.canvas, color: color.ink },
});

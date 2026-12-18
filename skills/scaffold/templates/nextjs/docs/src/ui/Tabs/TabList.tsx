"use client";

import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type TabListProps = {
  label: string;
  tone?: keyof typeof toneStyles;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Segmented control. Arrow keys move between tabs and select them. */
export function TabList({ label, tone = "default", children, xstyle }: TabListProps) {
  return (
    <BaseTabs.List activateOnFocus aria-label={label} {...stylex.props(styles.root, toneStyles[tone], xstyle)}>
      {children}
    </BaseTabs.List>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
  },
});

const toneStyles = stylex.create({
  default: { backgroundColor: color.surface, borderColor: color.line, gap: space.none },
  // Flush cells filling a card header, divided by hairlines.
  cells: {
    alignSelf: "stretch",
    gap: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
  },
});

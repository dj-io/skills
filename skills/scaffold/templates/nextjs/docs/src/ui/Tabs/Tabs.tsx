"use client";

import { type ReactNode, useState } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";

import { TabsContext } from "@/ui/Tabs/TabsContext";

type TabsProps = {
  /** The tab selected first, when nothing outside chooses. */
  defaultValue: string;
  /** The tab selected, when something outside chooses: give `onSelect` too, to hear of a click. */
  value?: string;
  /** Hears of each tab picked, with its value. */
  onSelect?: (value: string) => void;
  children: ReactNode;
};

/**
 * A set of tabs and the panels they show, on Base UI's tabs, which give the
 * roles, the ids that join a tab to its panel, and arrow keys between tabs.
 * It draws no box of its own, so its tabs and panels lay out as if it weren't
 * there. It keeps its own selection unless given `value`.
 */
export function Tabs({ defaultValue, value, onSelect, children }: TabsProps) {
  const [own, setOwn] = useState(defaultValue);
  const selected = value ?? own;
  const select = (next: string) => {
    setOwn(next);
    onSelect?.(next);
  };
  return (
    <TabsContext value={selected}>
      <BaseTabs.Root value={selected} onValueChange={(next) => select(String(next))} {...stylex.props(styles.root)}>
        {children}
      </BaseTabs.Root>
    </TabsContext>
  );
}

const styles = stylex.create({
  root: { display: "contents" },
});

"use client";

import type { ReactNode } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type CommandItemProps<Item> = {
  /** The item it shows, one of the <CommandPalette>'s `items`. */
  value: Item;
  /** Its place in the list, counted across every label. */
  index: number;
  /** Where it leads: a link, so it opens in a new tab with ⌘ or Ctrl held. */
  href: string;
  /** Called when it's picked, by click or Enter, with no key held to open a new tab. */
  onChoose: () => void;
  children: ReactNode;
};

/** One row of a <CommandList>: a link that the arrow keys highlight and Enter follows. */
export function CommandItem<Item>({ value, index, href, onChoose, children }: CommandItemProps<Item>) {
  return (
    <Autocomplete.Item
      value={value}
      index={index}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        onChoose();
      }}
      render={(props, { highlighted }) => <a href={href} {...mergeProps(props, stylex.props(styles.item, highlighted && styles.highlighted))} />}
    >
      {children}
    </Autocomplete.Item>
  );
}

const styles = stylex.create({
  item: {
    display: "block",
    paddingBlock: space.xs,
    paddingInline: space.sm,
    borderRadius: radius.md,
    color: color.ink,
    textDecoration: "none",
    scrollMarginBlock: space.xs,
    cursor: "pointer",
    outline: "none",
  },
  highlighted: { backgroundColor: color.surfaceRaised },
});

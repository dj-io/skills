"use client";

import type { ReactNode } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";

type CommandPaletteProps<Item> = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Its accessible name, read as it opens. */
  label: string;
  /** What opens it, a <CommandTrigger>, kept in the page where it's placed. */
  trigger: ReactNode;
  /** The items listed, in order, already matched to the query: each <CommandItem> takes one as its value. */
  items: ReadonlyArray<Item>;
  query: string;
  onQueryChange: (query: string) => void;
  /** Hears of the item the keyboard or pointer lands on, or `undefined` when it leaves the list. */
  onHighlight: (item: Item | undefined) => void;
  /** Its parts, top to bottom: a <CommandInput>, a <CommandBody>, a <CommandFooter>. */
  children: ReactNode;
};

/** Whether Base UI is fading a part in or out, so it's drawn at its hidden end. */
function isMoving(status: string | undefined): boolean {
  return status === "starting" || status === "ending";
}

/**
 * A search over a list, in a dialog over the page, on Base UI's dialog and
 * autocomplete: focus held inside, Esc or a click beside it to close, focus back on
 * the trigger after, and arrow keys through the list with the input keeping
 * focus. The list is the caller's to match: it shows `items` as given.
 */
export function CommandPalette<Item>({ open, onOpenChange, label, trigger, items, query, onQueryChange, onHighlight, children }: CommandPaletteProps<Item>) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      {trigger}
      <Dialog.Portal>
        <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
        <Dialog.Viewport {...stylex.props(styles.viewport)}>
          <Dialog.Popup aria-label={label} render={(props, { transitionStatus }) => <div {...mergeProps(props, stylex.props(styles.popup, isMoving(transitionStatus) && styles.popupAway))} />}>
            <Autocomplete.Root
              open
              inline
              items={[...items]}
              filter={null}
              value={query}
              onValueChange={(next) => onQueryChange(next)}
              onItemHighlighted={(item) => onHighlight(item as Item | undefined)}
              autoHighlight="always"
              keepHighlight
            >
              {children}
            </Autocomplete.Root>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const styles = stylex.create({
  // Unseen, and there only so a click beside the panel closes it: the page stays as bright as it was.
  backdrop: { position: "fixed", inset: 0, zIndex: layer.dialog },
  viewport: {
    position: "fixed",
    inset: 0,
    zIndex: layer.dialog,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingTop: { default: space.md, [media.md]: space.section },
    paddingInline: layout.gutter,
  },
  // Frosted, so the page shows faintly through it; tall enough for a page of results beside its preview, and never closer than 48px to the screen's top and bottom.
  popup: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: 940,
    height: "min(580px, calc(100dvh - 96px))",
    overflow: "hidden",
    backgroundColor: color.glass,
    backdropFilter: "blur(24px) saturate(160%)",
    color: color.ink,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.lineStrong,
    borderRadius: radius.xl,
    boxShadow: shadow.float,
    opacity: 1,
    transform: "none",
    transitionProperty: "opacity, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.enter,
  },
  popupAway: { opacity: 0, transform: "translateY(-8px) scale(0.98)" },
});

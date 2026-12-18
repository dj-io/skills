import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import { Search } from "lucide-react";

import { Kbd } from "@/ui/primitives/Kbd/Kbd";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

type CommandTriggerProps = {
  /** What it searches, shown where there's room and always its accessible name. */
  label: string;
  /** The shortcut that opens it too, as its keys read (⌘K). */
  shortcut: string;
};

/** What opens a <CommandPalette>: a search field's look, its shortcut at the end; on a phone, the magnifier alone. */
export function CommandTrigger({ label, shortcut }: CommandTriggerProps) {
  return (
    <Dialog.Trigger aria-label={label} {...stylex.props(styles.trigger)}>
      <Search size={14} aria-hidden {...stylex.props(styles.icon)} />
      <span {...stylex.props(styles.wide)}>{label}</span>
      <Kbd xstyle={[styles.wide, styles.shortcut]}>{shortcut}</Kbd>
    </Dialog.Trigger>
  );
}

const styles = stylex.create({
  trigger: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xs,
    height: 32,
    minWidth: { default: 32, [media.sm]: 200 },
    paddingInline: { default: space.xs, [media.sm]: space.sm },
    // The keycap sits as far in from the end as from the top and bottom: (32 − 2 × 1 border − 20) / 2.
    paddingInlineEnd: { default: space.xs, [media.sm]: 5 },
    justifyContent: { default: "center", [media.sm]: "flex-start" },
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: color.line, ":hover": color.lineStrong },
    backgroundColor: color.surface,
    color: { default: color.inkMuted, ":hover": color.ink },
    fontFamily: fontFamily.sans,
    fontSize: fontSize.sm,
    cursor: "pointer",
    transitionProperty: "border-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  icon: { flexShrink: 0 },
  wide: { display: { default: "none", [media.sm]: "inline-flex" } },
  shortcut: { marginInlineStart: "auto" },
});

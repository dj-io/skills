import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";

type CommandBodyProps = {
  /** The <CommandList>, on the left. */
  list: ReactNode;
  /** What the highlighted item holds, on the right once there's room for both. */
  preview: ReactNode;
  /** The preview's accessible name: it's a region the keyboard can reach, to scroll it. */
  previewLabel: string;
};

/** A <CommandPalette>'s middle: its list beside a preview of the item highlighted in it, each scrolling on its own. */
export function CommandBody({ list, preview, previewLabel }: CommandBodyProps) {
  return (
    <div {...stylex.props(styles.body)}>
      {list}
      <section aria-label={previewLabel} tabIndex={0} {...stylex.props(styles.preview)}>
        {preview}
      </section>
    </div>
  );
}

const styles = stylex.create({
  body: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 1fr) minmax(0, 1fr)" },
    // Grown from nothing, so the list's length never squeezes the input and footer above and below it.
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 0,
  },
  preview: {
    display: { default: "none", [media.md]: "block" },
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: color.line,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: -2,
  },
});

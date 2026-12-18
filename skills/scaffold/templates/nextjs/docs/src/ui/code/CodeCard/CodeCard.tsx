import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { CodeCardHeader } from "@/ui/code/CodeCard/CodeCardHeader";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";

type CodeCardProps = {
  /** Flush tab cells on the left of the header (language switch). */
  tabs?: ReactNode;
  /** Label after the tabs. */
  title?: ReactNode;
  /** Controls on the right of the header: alternates, copy. */
  actions?: ReactNode;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Editor card: a header row of tab cells, title, and actions over a code body. */
export function CodeCard({ tabs, title, actions, children, xstyle }: CodeCardProps) {
  return (
    <div {...stylex.props(styles.root, xstyle)}>
      <CodeCardHeader tabs={tabs} title={title} actions={actions} />
      <div {...stylex.props(styles.body)}>{children}</div>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    minWidth: 0,
    // Fills its slot, so stacked cards of different lengths cover one another.
    height: "100%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    borderRadius: radius.lg,
    backgroundColor: color.canvas,
    boxShadow: shadow.card,
  },
  body: { flexGrow: 1, minHeight: 0, overflowY: "auto", scrollbarWidth: "thin" },
});

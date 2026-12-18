import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

type CodeCardHeaderProps = {
  /** Flush tab cells on the left (language switch). */
  tabs?: ReactNode;
  /** Label after the tabs. */
  title?: ReactNode;
  /** Controls on the right: alternates, copy. */
  actions?: ReactNode;
};

/** A code card's header row: tab cells, a title, and actions, ruled off from the code. */
export function CodeCardHeader({ tabs, title, actions }: CodeCardHeaderProps) {
  return (
    <div {...stylex.props(styles.root)}>
      {tabs}
      <div {...stylex.props(styles.title)}>{title}</div>
      {actions && <div {...stylex.props(styles.actions)}>{actions}</div>}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "stretch",
    minHeight: 48,
    flexShrink: 0,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
  title: {
    display: "flex",
    alignItems: "center",
    flexGrow: 1,
    minWidth: 0,
    paddingInline: space.md,
  },
  actions: { display: "flex", alignItems: "center", gap: space.xxs, paddingInlineEnd: space.xs },
});

import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { Column } from "@/ui/primitives/Column/Column";
import { space } from "@/ui/tokens/space.stylex";

type SectionProps = Omit<ComponentProps<"section">, "className" | "style"> & {
  /** Vertical rhythm. */
  spacing?: keyof typeof spacingStyles;
  xstyle?: stylex.StyleXStyles;
};

/** A full-width band holding the page's column. */
export function Section({ spacing = "section", xstyle, children, ...props }: SectionProps) {
  return (
    <section {...props} {...stylex.props(styles.root, xstyle)}>
      <Column position="relative" xstyle={spacingStyles[spacing]}>
        {children}
      </Column>
    </section>
  );
}

const styles = stylex.create({
  root: { position: "relative" },
});

const spacingStyles = stylex.create({
  none: { paddingBlock: space.none },
  compact: { paddingBlock: space.xxl },
  section: { paddingBlock: space.section },
});

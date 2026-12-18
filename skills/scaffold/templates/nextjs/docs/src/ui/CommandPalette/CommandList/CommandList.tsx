import type { ReactNode } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/Text/Text";
import { space } from "@/ui/tokens/space.stylex";

type CommandListProps = {
  /** What it says while it has no items: nothing matches, or the items are still loading. */
  empty: ReactNode;
  /** Its <CommandGroup>s. */
  children: ReactNode;
};

/** A <CommandPalette>'s list, scrolling on its own, with its line for when there's nothing in it. */
export function CommandList({ empty, children }: CommandListProps) {
  return (
    <div {...stylex.props(styles.column)}>
      <Autocomplete.Empty>
        <Text size="sm" tone="muted" padding="md">
          {empty}
        </Text>
      </Autocomplete.Empty>
      <Autocomplete.List {...stylex.props(styles.list)}>{children}</Autocomplete.List>
    </div>
  );
}

const styles = stylex.create({
  column: { display: "flex", flexDirection: "column", minHeight: 0 },
  list: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: space.xs,
    scrollPaddingBlock: space.xs,
    outline: "none",
  },
});

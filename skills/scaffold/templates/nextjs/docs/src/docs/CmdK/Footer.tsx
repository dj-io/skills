import type { ReactNode } from "react";

import { searchCopy } from "@/docs/CmdK/searchCopy";
import { CommandFooter } from "@/ui/CommandPalette/CommandFooter/CommandFooter";
import { CommandHint } from "@/ui/CommandPalette/CommandFooter/CommandHint";

/** The search's foot: the site's mark at the left, the keys that drive it at the right, the one that opens a result last. */
export function Footer({ brand }: { brand: ReactNode }) {
  return (
    <CommandFooter brand={brand}>
      <CommandHint label={searchCopy.hints.close} keys={["Esc"]} />
      <CommandHint label={searchCopy.hints.navigate} keys={["↑", "↓"]} />
      <CommandHint label={searchCopy.hints.open} keys={["↵"]} />
    </CommandFooter>
  );
}

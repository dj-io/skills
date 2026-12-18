import type { ReactNode } from "react";
import { Autocomplete } from "@base-ui/react/autocomplete";

import { Text } from "@/ui/primitives/Text/Text";

type CommandGroupProps = {
  /** What its items are, over them: "Pages", "Results". */
  label: string;
  /** Its <CommandItem>s. */
  children: ReactNode;
};

/** A run of a <CommandList>'s items under a label, announced as a group. */
export function CommandGroup({ label, children }: CommandGroupProps) {
  return (
    <Autocomplete.Group>
      <Autocomplete.GroupLabel render={<Text size="xs" tone="subtle" weight="medium" paddingInline="sm" paddingTop="xs" paddingBottom="xxs" />}>{label}</Autocomplete.GroupLabel>
      {children}
    </Autocomplete.Group>
  );
}

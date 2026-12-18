import { FileText, Hash } from "lucide-react";

import { Highlighted } from "@/docs/CmdK/match/Highlighted";
import type { SearchHit } from "@/docs/CmdK/SearchHit";
import { styles } from "@/docs/CmdK/Results/ResultItem.styles";
import { sectionBreadcrumb } from "@/docs/CmdK/sectionBreadcrumb";
import { searchSnippet } from "@/docs/CmdK/Results/searchSnippet";
import { CommandItem } from "@/ui/CommandPalette/CommandList/CommandItem";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type SearchResultItemProps = {
  hit: SearchHit;
  /** Its place in the list. */
  index: number;
  onChoose: () => void;
};

/**
 * One result on one line: a page's or a heading's mark in a tile, its title,
 * and where it sits, at the right. On a phone, with no preview beside the
 * list, the stretch of it that matched shows under the title.
 */
export function ResultItem({ hit, index, onChoose }: SearchResultItemProps) {
  const { section, terms } = hit;
  const Icon = section.heading === undefined ? FileText : Hash;
  return (
    <CommandItem value={hit} index={index} href={section.href} onChoose={onChoose}>
      <Stack direction="row" align="center" gap="sm">
        <Stack align="center" justify="center" fixed width={26} height={26} radius="sm" fill="neutral">
          <Icon size={14} aria-hidden />
        </Stack>
        <Stack gap="none" grow>
          <Text size="sm" weight="medium" truncate>
            <Highlighted text={section.heading ?? section.page} terms={terms} />
          </Text>
          <Text size="xs" tone="muted" clamp={2} xstyle={styles.snippet}>
            <Highlighted text={searchSnippet(section, terms)} terms={terms} />
          </Text>
        </Stack>
        <Text size="xs" tone="subtle" align="end" truncate xstyle={styles.place}>
          {sectionBreadcrumb(section)}
        </Text>
      </Stack>
    </CommandItem>
  );
}

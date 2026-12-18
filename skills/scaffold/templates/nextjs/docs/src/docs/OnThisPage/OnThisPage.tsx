import { docsCopy } from "@/docs/docsCopy";
import type { TocEntry } from "@/docs/md/parseDocsMarkdown";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** The page's headings, linked, under "On this page", sub-headings set in. Nothing for a page without headings. */
export function OnThisPage({ entries }: { entries: ReadonlyArray<TocEntry> }) {
  if (entries.length === 0) return null;
  return (
    <Stack gap="sm">
      <Text as="span" size="xs" tone="subtle" caps>
        {docsCopy.onThisPage}
      </Text>
      <Stack as="ul" gap="xs">
        {entries.map((entry) => (
          <Box as="li" key={entry.id} paddingStart={entry.depth === 3 ? "sm" : undefined}>
            <TextLink href={`#${entry.id}`} size="sm">
              {entry.text}
            </TextLink>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
}

import { PreviewRuns } from "@/docs/CmdK/Preview/PreviewRuns";
import type { SearchRun } from "@/docs/CmdK/searchIndex/searchSections";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type PreviewItemProps = {
  runs: ReadonlyArray<SearchRun>;
  terms: ReadonlyArray<string>;
};

/** A list item in the preview, behind its bullet. */
export function PreviewItem({ runs, terms }: PreviewItemProps) {
  return (
    <Stack direction="row" gap="xs">
      <Text as="span" size="sm" tone="subtle" aria-hidden>
        •
      </Text>
      <Text size="sm" tone="muted" leading="relaxed">
        <PreviewRuns runs={runs} terms={terms} />
      </Text>
    </Stack>
  );
}

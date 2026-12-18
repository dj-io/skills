import type { DocsBlock } from "@/docs/md/parseDocsMarkdown";
import { MarkdownBlock } from "@/docs/md/primitives/MarkdownBody/MarkdownBlock";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** A docs page's body: its blocks, top to bottom, each drawn by its part. */
export function MarkdownBody({ blocks }: { blocks: ReadonlyArray<DocsBlock> }) {
  return (
    <Stack gap="lg">
      {blocks.map((block, index) => (
        <MarkdownBlock key={index} block={block} />
      ))}
    </Stack>
  );
}

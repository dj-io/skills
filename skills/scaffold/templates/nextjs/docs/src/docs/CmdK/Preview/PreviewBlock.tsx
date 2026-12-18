import { PreviewCode } from "@/docs/CmdK/Preview/PreviewCode";
import { PreviewItem } from "@/docs/CmdK/Preview/PreviewItem";
import { PreviewRuns } from "@/docs/CmdK/Preview/PreviewRuns";
import type { SearchBlock } from "@/docs/CmdK/searchIndex/searchSections";
import { Text } from "@/ui/primitives/Text/Text";

type PreviewBlockProps = {
  block: SearchBlock;
  terms: ReadonlyArray<string>;
};

/** One block of a section in the preview: the start of a code sample, a list item, or a paragraph or table row as text. */
export function PreviewBlock({ block, terms }: PreviewBlockProps) {
  if (block.kind === "code") return <PreviewCode code={block.runs[0]?.text ?? ""} terms={terms} />;
  if (block.kind === "item") return <PreviewItem runs={block.runs} terms={terms} />;
  return (
    <Text size="sm" tone="muted" leading="relaxed">
      <PreviewRuns runs={block.runs} terms={terms} />
    </Text>
  );
}

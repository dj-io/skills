import { CodeGroup } from "@/docs/md/primitives/CodeGroup/CodeGroup";
import type { DocsBlock } from "@/docs/md/parseDocsMarkdown";
import { Callout } from "@/docs/md/primitives/MarkdownBody/blocks/Callout";
import { SectionHeading } from "@/docs/md/primitives/MarkdownBody/blocks/SectionHeading";
import { List } from "@/docs/md/primitives/MarkdownBody/blocks/List";
import { Paragraph } from "@/docs/md/primitives/MarkdownBody/blocks/Paragraph";
import { Table } from "@/docs/md/primitives/MarkdownBody/blocks/Table";

/** One block of a docs page, drawn by the part for its kind. */
export function MarkdownBlock({ block }: { block: DocsBlock }) {
  switch (block.kind) {
    case "heading":
      return <SectionHeading heading={block} />;
    case "paragraph":
      return <Paragraph tokens={block.tokens} />;
    case "list":
      return <List ordered={block.ordered} items={block.items} />;
    case "code":
      return <CodeGroup samples={block.samples} />;
    case "callout":
      return <Callout tone={block.tone} tokens={block.tokens} />;
    case "table":
      return <Table header={block.header} rows={block.rows} />;
  }
}

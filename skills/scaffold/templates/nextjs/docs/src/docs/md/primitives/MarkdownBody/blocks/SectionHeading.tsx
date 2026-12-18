import type { DocsBlock } from "@/docs/md/parseDocsMarkdown";
import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Text } from "@/ui/primitives/Text/Text";

/** A section heading, the anchor its "On this page" entry links to: a `##` opens a section, ruled off from the last; a `###` sits inside one. A walkthrough's step number is set in the accent, to mark the path through the page. */
export function SectionHeading({ heading }: { heading: Extract<DocsBlock, { kind: "heading" }> }) {
  const section = heading.depth === 2;
  return (
    <Heading
      level={heading.depth}
      size={section ? "lg" : "md"}
      id={heading.id}
      ruled={section ? "top" : undefined}
      paddingTop={section ? "xl" : undefined}
      marginTop={section ? "md" : "xs"}
    >
      {heading.step && (
        <Text as="span" tone="accent">
          {heading.step}:{" "}
        </Text>
      )}
      <MarkdownInline tokens={heading.tokens} />
    </Heading>
  );
}

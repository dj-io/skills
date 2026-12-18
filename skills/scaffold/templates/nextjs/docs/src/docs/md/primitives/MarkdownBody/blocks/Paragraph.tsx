import type { Token } from "marked";

import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Text } from "@/ui/primitives/Text/Text";

/** A paragraph of a docs page, in the reading size, muted so code and links stand out. */
export function Paragraph({ tokens }: { tokens: ReadonlyArray<Token> }) {
  return (
    <Text size="md" leading="relaxed" tone="muted">
      <MarkdownInline tokens={tokens} />
    </Text>
  );
}

import type { Token } from "marked";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";

import type { CalloutTone } from "@/docs/md/parseDocsMarkdown";
import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

const icons = { note: Info, tip: Lightbulb, warning: TriangleAlert } as const;

/** Each kind's box and icon: notes and tips sit quietly on the surface, edged; a warning takes a faint warm wash, unedged. */
const looks = {
  note: { fill: "surface", border: "line", icon: "subtle" },
  tip: { fill: "surface", border: "line", icon: "subtle" },
  warning: { fill: "cautionWash", border: undefined, icon: "caution" },
} as const;

/** A note, tip or warning set off from the text: a box tinted for its kind, its kind's icon, and its words. */
export function Callout({ tone, tokens }: { tone: CalloutTone; tokens: ReadonlyArray<Token> }) {
  const Icon = icons[tone];
  const look = looks[tone];
  return (
    <Stack role="note" direction="row" align="start" gap="sm" padding="md" radius="lg" border={look.border} fill={look.fill}>
      <Text as="span" tone={look.icon} fixed paddingTop="xxs">
        <Icon size={16} aria-hidden />
      </Text>
      <Text size="sm" leading="relaxed" tone="muted">
        <MarkdownInline tokens={tokens} />
      </Text>
    </Stack>
  );
}

import { termPattern } from "@/docs/CmdK/match/termPattern";
import { Text } from "@/ui/primitives/Text/Text";

type HighlightedProps = {
  text: string;
  /** The words the search matched, marked wherever they start a word. */
  terms: ReadonlyArray<string>;
};

/** Text with the words a search matched marked in the accent's wash, in ink so they keep their contrast, so a reader sees why a result came up. */
export function Highlighted({ text, terms }: HighlightedProps) {
  const pattern = termPattern(terms);
  if (!pattern) return text;
  // Splitting on a pattern with one group puts each match at an odd index.
  return text.split(pattern).map((part, index) =>
    index % 2 ? (
      <Text as="mark" key={index} fill="accentSoft" tone="ink" radius="sm">
        {part}
      </Text>
    ) : (
      part
    ),
  );
}

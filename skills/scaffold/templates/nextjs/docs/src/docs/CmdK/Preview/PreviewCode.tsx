import { Highlighted } from "@/docs/CmdK/match/Highlighted";
import { Text } from "@/ui/primitives/Text/Text";

/** The most lines of a code sample the preview shows: the rest is a click away. */
const CODE_LINES = 14;

type PreviewCodeProps = {
  code: string;
  terms: ReadonlyArray<string>;
};

/** The start of a code sample in the preview, cut after a screen's worth of lines, the words that matched marked. */
export function PreviewCode({ code, terms }: PreviewCodeProps) {
  const lines = code.split("\n");
  const shown = lines.slice(0, CODE_LINES).join("\n") + (lines.length > CODE_LINES ? "\n…" : "");
  return (
    <Text as="pre" mono size="xs" pre fill="canvas" border="line" radius="md" padding="sm" overflow="hidden">
      <Highlighted text={shown} terms={terms} />
    </Text>
  );
}

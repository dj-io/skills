import type { CodeSample } from "@/docs/md/codeSample";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { Text } from "@/ui/primitives/Text/Text";

/** One code sample on its own card: its label over it, a button to copy it. */
export function SampleCard({ sample }: { sample: CodeSample }) {
  return (
    <CodeCard title={<Text as="span" size="sm" tone="muted">{sample.label}</Text>} actions={<CopyButton text={sample.code} />}>
      <CodeBlock code={sample.code} lang={sample.lang} />
    </CodeCard>
  );
}

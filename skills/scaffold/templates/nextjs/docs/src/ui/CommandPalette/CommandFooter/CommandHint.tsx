import { Kbd } from "@/ui/primitives/Kbd/Kbd";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type CommandHintProps = {
  /** What the keys do. */
  label: string;
  /** The keys, each its own keycap: ["↑", "↓"]. */
  keys: ReadonlyArray<string>;
};

/** What a key does, then the key, in a <CommandFooter>. */
export function CommandHint({ label, keys }: CommandHintProps) {
  return (
    <Stack direction="row" align="center" gap="xxs">
      <Text as="span" size="xs" tone="muted" paddingEnd="xxs">
        {label}
      </Text>
      {keys.map((key) => (
        <Kbd key={key}>{key}</Kbd>
      ))}
    </Stack>
  );
}

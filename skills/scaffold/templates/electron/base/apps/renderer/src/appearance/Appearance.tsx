import { ThemePicker } from "@renderer/appearance/ThemePicker";
import { appearanceCopy } from "@renderer/appearance/appearanceCopy";
import { Heading } from "@renderer/ui/primitives/Heading/Heading";
import { Stack } from "@renderer/ui/primitives/Stack/Stack";
import { Text } from "@renderer/ui/primitives/Text/Text";

/** The appearance settings: the theme, and what each choice does. */
export function Appearance() {
  return (
    <Stack as="section" aria-labelledby="appearance" gap="sm">
      <Heading level={2} size="md" id="appearance">
        {appearanceCopy.title}
      </Heading>
      <ThemePicker />
      <Text size="sm" tone="muted">
        {appearanceCopy.themeHint}
      </Text>
    </Stack>
  );
}

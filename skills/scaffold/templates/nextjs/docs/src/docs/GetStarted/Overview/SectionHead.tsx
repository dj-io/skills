import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A section's heading on the overview, a line of lead under it if it has one, set clear of the section above. */
export function SectionHead({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <Stack gap="xs" paddingTop="xl">
      <Heading level={2} size="lg" id={id}>
        {title}
      </Heading>
      {lead && (
        <Text size="md" tone="muted" maxWidth="68ch">
          {lead}
        </Text>
      )}
    </Stack>
  );
}

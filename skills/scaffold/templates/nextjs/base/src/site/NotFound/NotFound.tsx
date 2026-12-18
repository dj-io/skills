import { notFoundCopy } from "@/site/NotFound/notFoundCopy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Eyebrow } from "@/ui/primitives/Eyebrow/Eyebrow";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Section } from "@/ui/primitives/Section/Section";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The 404: what happened, and the way back home. */
export function NotFound() {
  const { code, title, body, home } = notFoundCopy;
  return (
    <Section>
      <Stack gap="xl" align="start">
        <Stack gap="md" align="start">
          <Eyebrow>{code}</Eyebrow>
          <Heading level={1} size="display" maxWidth="14ch">
            {title}
          </Heading>
        </Stack>
        <Text size="lg" tone="muted" maxWidth="44ch">
          {body}
        </Text>
        <Button href={routes.home}>{home}</Button>
      </Stack>
    </Section>
  );
}

import { HeroActions } from "@/marketing/Hero/HeroActions";
import { heroCopy } from "@/marketing/Hero/heroCopy";
import { Reveal } from "@/ui/motion/Reveal";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Section } from "@/ui/primitives/Section/Section";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The page's opening: the headline, what the product is, and the action to take. */
export function Hero() {
  return (
    <Section>
      <Reveal>
        <Stack gap="xl" align="start">
          <Stack gap="lg" align="start">
            <Heading level={1} size="hero" maxWidth="14ch">
              {heroCopy.headline}
            </Heading>
            <Text size="lg" tone="muted" maxWidth="44ch">
              {heroCopy.lead}
            </Text>
          </Stack>
          <HeroActions />
        </Stack>
      </Reveal>
    </Section>
  );
}

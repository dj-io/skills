import { heroCopy } from "@/marketing/Hero/heroCopy";
import { routes } from "@/site/routes";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** What the hero asks a visitor to do next. */
export function HeroActions() {
  return (
    <Stack direction="row" gap="xs" wrap>
      <Button href={routes.contact}>{heroCopy.actions.primary}</Button>
    </Stack>
  );
}

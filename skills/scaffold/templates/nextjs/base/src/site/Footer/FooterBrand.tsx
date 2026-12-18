import { Logo } from "@/site/Logo/Logo";
import { product } from "@/site/product";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The footer's brand: the logo over what the product is, in a line. */
export function FooterBrand() {
  return (
    <Stack gap="md" maxWidth="36ch">
      <Logo />
      <Text size="sm" tone="muted">
        {product.summary}
      </Text>
    </Stack>
  );
}

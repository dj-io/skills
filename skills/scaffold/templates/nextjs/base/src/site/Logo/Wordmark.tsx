import { product } from "@/site/product";
import { Text } from "@/ui/primitives/Text/Text";

/** The product's name, set in the brand's type: the mono face, large and tracked in. */
export function Wordmark() {
  return (
    <Text as="span" mono size="lg" weight="semibold" tracking="snug" leading="inherit">
      {product.name}
    </Text>
  );
}

import { FooterBrand } from "@/site/Footer/FooterBrand";
import { styles } from "@/site/Footer/Footer.styles";
import { product } from "@/site/product";
import { Box } from "@/ui/primitives/Box/Box";
import { Column } from "@/ui/primitives/Column/Column";
import { Text } from "@/ui/primitives/Text/Text";

/** The page's ruled grid, kept for the footer alone: a hairline across its top and rails either side. The brand on the left, the legal line on the right. */
export function Footer() {
  return (
    <Box as="footer" ruled="top">
      <Column ruled="rails" paddingBlock="xxl">
        <Box xstyle={styles.top}>
          <FooterBrand />
          <Text size="sm" tone="subtle">
            © {product.name}
          </Text>
        </Box>
      </Column>
    </Box>
  );
}

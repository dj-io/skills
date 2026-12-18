import { Wordmark } from "@/site/Logo/Wordmark";
import { product } from "@/site/product";
import { routes } from "@/site/routes";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** The wordmark, linking home. */
export function Logo() {
  return (
    <TextLink href={routes.home} aria-label={`${product.name} home`} tone="ink">
      <Wordmark />
    </TextLink>
  );
}

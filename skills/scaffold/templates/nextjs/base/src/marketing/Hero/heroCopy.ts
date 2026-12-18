import { product } from "@/site/product";

/** The hero's words: the headline, the lead under it, and its action. */
export const heroCopy = {
  headline: product.tagline,
  lead: product.description,
  actions: { primary: "Get in touch" },
} as const;

import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * A link that prefetches only when asked to. Most of the site's links lead
 * to surfaces this app doesn't serve yet (docs, the dashboard, sign-in), where
 * a prefetch is a wasted request that fails; pass `prefetch` for a route
 * this app serves.
 */
export function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}

import type { ReactNode } from "react";

import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** Text link in the top bar. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <TextLink href={href} shape="pill" size="sm" weight="medium">
      {children}
    </TextLink>
  );
}

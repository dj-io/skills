import type { ReactNode } from "react";

import { navLinks } from "@/site/Header/navLinks";
import { NavLink } from "@/site/Header/NavLink";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The header's links: the surface's search first, when it has one, then each of `navLinks`. */
export function Nav({ search }: { search?: ReactNode }) {
  return (
    <Stack as="nav" aria-label="Main" direction="row" align="center" gap="xxs">
      {search}
      {navLinks.map(({ href, label }) => (
        <NavLink key={href} href={href}>
          {label}
        </NavLink>
      ))}
    </Stack>
  );
}

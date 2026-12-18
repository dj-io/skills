import type { ReactNode } from "react";

import { Nav } from "@/site/Header/Nav";
import { Logo } from "@/site/Logo/Logo";
import { Box } from "@/ui/primitives/Box/Box";
import { Column } from "@/ui/primitives/Column/Column";
import { Stack } from "@/ui/primitives/Stack/Stack";

/**
 * Sticky top bar, frosted over the page: logo left; pages and account actions right.
 * @param search The surface's search, first among the actions, when it has one: the docs pass theirs.
 */
export function Header({ search }: { search?: ReactNode }) {
  return (
    <Box as="header" position="sticky" fill="frosted" ruled="bottom">
      <Column>
        <Stack direction="row" align="center" justify="between" height={60}>
          <Logo />
          <Nav search={search} />
        </Stack>
      </Column>
    </Box>
  );
}

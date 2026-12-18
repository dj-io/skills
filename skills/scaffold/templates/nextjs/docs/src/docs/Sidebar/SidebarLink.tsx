import type { DocsIndexEntry } from "@/docs/catalog/docsCatalog";
import { Box } from "@/ui/primitives/Box/Box";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** A page in the docs' sidebar: quiet, or lit on a raised fill while it's the page open. */
export function SidebarLink({ page, active }: { page: DocsIndexEntry; active: boolean }) {
  return (
    <Box as="li" radius="md" fill={active ? "raised" : undefined}>
      <TextLink
        href={page.href}
        prefetch
        aria-current={active ? "page" : undefined}
        tone={active ? "ink" : "quiet"}
        weight={active ? "medium" : undefined}
        size="sm"
        shape="item"
      >
        {page.title}
      </TextLink>
    </Box>
  );
}

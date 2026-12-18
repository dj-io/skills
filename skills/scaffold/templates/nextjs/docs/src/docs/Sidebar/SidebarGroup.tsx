import type { DocsIndexEntry } from "@/docs/catalog/docsCatalog";
import { SidebarLink } from "@/docs/Sidebar/SidebarLink";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One group of the docs' sidebar: its name, then its pages. */
export function SidebarGroup({ group, pages, active }: { group: string; pages: ReadonlyArray<DocsIndexEntry>; active?: string }) {
  return (
    <Stack gap="xs">
      <Text as="span" size="sm" weight="semibold" paddingInline="sm">
        {group}
      </Text>
      <Stack as="ul" gap="none">
        {pages.map((page) => (
          <SidebarLink key={page.slug} page={page} active={page.slug === active} />
        ))}
      </Stack>
    </Stack>
  );
}

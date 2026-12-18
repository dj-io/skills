import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { LinkColumn } from "@/docs/GetStarted/Overview/Explore/LinkColumn";
import { styles } from "@/docs/GetStarted/Overview/Explore/Explore.styles";
import { SectionHead } from "@/docs/GetStarted/Overview/SectionHead";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** Every docs page, a column per group, then the resources beside them. */
export function Explore() {
  const { title, resources } = overviewCopy.explore;
  return (
    <Stack as="section" aria-labelledby="explore" gap="lg">
      <SectionHead id="explore" title={title} />
      <Box xstyle={styles.columns}>
        {docsCatalog.groups().map(({ group, pages }) => (
          <LinkColumn key={group} title={group} links={pages.map((page) => ({ label: page.title, href: page.href }))} />
        ))}
        <LinkColumn title={resources.title} links={resources.links} />
      </Box>
    </Stack>
  );
}

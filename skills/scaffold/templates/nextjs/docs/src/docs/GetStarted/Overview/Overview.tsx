import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { Explore } from "@/docs/GetStarted/Overview/Explore/Explore";
import { Article } from "@/docs/md/primitives/MarkdownPage/Article/Article";
import { Docs } from "@/docs/Docs";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The docs' home: what the docs cover, from overview.md, then every page by group. Wide, with no headings column. */
export function Overview() {
  const source = docsCatalog.source("overview");
  const document = docsCatalog.document("overview");
  if (!source || !document) throw new Error("The docs' nav lists no overview page.");
  return (
    <Docs active="overview">
      <Stack gap="xl">
        <Article source={source} document={document} />
        <Explore />
      </Stack>
    </Docs>
  );
}

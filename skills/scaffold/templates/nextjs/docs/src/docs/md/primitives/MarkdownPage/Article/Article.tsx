import { PageHeader } from "@/docs/md/primitives/MarkdownPage/Article/PageHeader";
import type { DocsDocument } from "@/docs/md/parseDocsMarkdown";
import type { DocsSource } from "@/docs/catalog/docsCatalog";
import { MarkdownBody } from "@/docs/md/primitives/MarkdownBody/MarkdownBody";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** A docs page's article, a reading column wide: its header (group, title, actions, lead), then its body. */
export function Article({ source, document }: { source: DocsSource; document: DocsDocument }) {
  return (
    <Stack as="article" gap="xl" maxWidth={720}>
      <PageHeader source={source} title={document.title} lead={document.lead} />
      <MarkdownBody blocks={document.blocks} />
    </Stack>
  );
}

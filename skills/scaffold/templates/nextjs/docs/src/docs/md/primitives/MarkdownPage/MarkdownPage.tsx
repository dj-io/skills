import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { Article } from "@/docs/md/primitives/MarkdownPage/Article/Article";
import { Docs } from "@/docs/Docs";

/**
 * A docs page drawn from its Markdown: the page list, the article, and its
 * headings on the side. Each page's own component draws itself with it.
 * @param slug The page's slug in the docs' nav: "your-tools".
 */
export function MarkdownPage({ slug }: { slug: string }) {
  const source = docsCatalog.source(slug);
  const document = docsCatalog.document(slug);
  if (!source || !document) throw new Error(`No docs page is listed as "${slug}".`);
  return (
    <Docs active={slug} toc={document.toc}>
      <Article source={source} document={document} />
    </Docs>
  );
}

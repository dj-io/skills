import { Suspense } from "react";

import { PageBySlug } from "@/docs/catalog/PageBySlug";
import { MarkdownPageFallback } from "@/docs/md/primitives/MarkdownPage/MarkdownPageFallback";
import { docsCatalog } from "@/docs/catalog/docsCatalog";

/** Every page but the overview, which is /docs itself, is built ahead. */
export function generateStaticParams() {
  return docsCatalog.slugs("page");
}

/** The page's title and description, from its Markdown. */
export async function generateMetadata({ params }: PageProps<"/docs/[slug]">) {
  return docsCatalog.metadata((await params).slug);
}

/** A docs page by its slug, the page list showing while the URL resolves. */
export default function DocsSlugPage({ params }: PageProps<"/docs/[slug]">) {
  return (
    <Suspense fallback={<MarkdownPageFallback />}>
      <PageBySlug params={params} />
    </Suspense>
  );
}

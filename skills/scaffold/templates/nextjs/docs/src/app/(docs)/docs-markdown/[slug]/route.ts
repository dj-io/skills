import { docsMarkdown } from "@/docs/catalog/docsMarkdown";
import { docsCatalog } from "@/docs/catalog/docsCatalog";

/** Every page's Markdown is built ahead, the overview's included. */
export function generateStaticParams() {
  return docsCatalog.slugs("markdown");
}

/** A docs page as Markdown, at `/docs/<slug>.md`. */
export async function GET(_request: Request, { params }: RouteContext<"/docs-markdown/[slug]">) {
  return docsMarkdown((await params).slug);
}

import "server-only";

import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { textResponse } from "@/docs/catalog/textResponse";

/** A docs page as Markdown, served at `/docs/<slug>.md` by the rewrite in next.config.ts; a slug with no page is a 404. */
export function docsMarkdown(slug: string): Response {
  const source = docsCatalog.source(slug);
  return source ? textResponse(source.published, "text/markdown") : textResponse("No docs page here.", "text/plain", 404);
}

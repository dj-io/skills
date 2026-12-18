import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { textResponse } from "@/docs/catalog/textResponse";

/** The docs for LLMs, per llmstxt.org. */
export function GET() {
  return textResponse(docsCatalog.llmsTxt(), "text/plain");
}

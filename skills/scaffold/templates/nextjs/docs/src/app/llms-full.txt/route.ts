import { docsCatalog } from "@/docs/catalog/docsCatalog";
import { textResponse } from "@/docs/catalog/textResponse";

/** Every docs page as Markdown, in one file. */
export function GET() {
  return textResponse(docsCatalog.llmsFullTxt(), "text/plain");
}

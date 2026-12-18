import { Overview } from "@/docs/GetStarted/Overview/Overview";
import { docsCatalog } from "@/docs/catalog/docsCatalog";

/** The overview's title and description, from its Markdown. */
export const metadata = docsCatalog.metadata("overview");

/** The docs' home, at /docs. */
export default function DocsHomePage() {
  return <Overview />;
}

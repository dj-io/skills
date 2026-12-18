import { firstRequest } from "@/docs/GetStarted/Quickstart/firstRequest";
import { sdkFences } from "@/docs/md/snippets/fences/sdkFences";

/**
 * What pages share, by the name a page writes on a line of its own
 * (`{{first-request}}`), as Markdown, so a sample or a product fact written
 * once never drifts between the pages that show it.
 */
export const docsSnippets: Readonly<Record<string, string>> = {
  "first-request": sdkFences(firstRequest),
};

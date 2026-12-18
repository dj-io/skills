import { Docs } from "@/docs/Docs";

/** What a docs page shows while its URL resolves: the page list, beside an empty article. */
export function MarkdownPageFallback() {
  return <Docs>{null}</Docs>;
}

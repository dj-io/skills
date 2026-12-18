import type { SearchBlock, SearchSection } from "@/docs/CmdK/searchIndex/searchSections";

/**
 * A section's words as one line of plain text, for search to index and for a
 * result's snippet.
 * @param kinds Which of its blocks to read: all of them unless given, the prose alone with `["paragraph", "item", "row"]`.
 */
export function sectionText(section: SearchSection, kinds?: ReadonlyArray<SearchBlock["kind"]>): string {
  return section.blocks
    .filter((block) => !kinds || kinds.includes(block.kind))
    .map((block) => block.runs.map((run) => run.text).join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

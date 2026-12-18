import type { SearchSection } from "@/docs/CmdK/searchIndex/searchSections";

/** A section the search found, with the words of it that matched, to mark where it's shown. */
export type SearchHit = { section: SearchSection; terms: ReadonlyArray<string> };

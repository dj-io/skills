import { sectionText } from "@/docs/CmdK/searchIndex/sectionText";
import type { SearchSection } from "@/docs/CmdK/searchIndex/searchSections";
import { termPattern } from "@/docs/CmdK/match/termPattern";

/** How much of a section a result shows, in characters. */
const snippetConfig = {
  /** Kept before the first match, so it reads in its sentence. */
  before: 48,
  /** The snippet's length in all. */
  length: 180,
};

/**
 * The stretch of a section a result shows: around the first word that
 * matched, in its prose, or in its code if that's the only place; the
 * section's opening when nothing matched, as a page listed before a search.
 */
export function searchSnippet(section: SearchSection, terms: ReadonlyArray<string>): string {
  const prose = sectionText(section, ["paragraph", "item", "row"]);
  const text = firstMatch(prose, terms) === undefined && firstMatch(sectionText(section), terms) !== undefined ? sectionText(section) : prose;
  const match = firstMatch(text, terms) ?? 0;
  const start = wordStart(text, Math.max(0, match - snippetConfig.before));
  const cut = text.slice(start, start + snippetConfig.length);
  return `${start > 0 ? "…" : ""}${cut}${start + snippetConfig.length < text.length ? "…" : ""}`;
}

/** Where the first matched word starts in `text`, or `undefined` if none is in it. */
function firstMatch(text: string, terms: ReadonlyArray<string>): number | undefined {
  const pattern = termPattern(terms);
  const found = pattern?.exec(text);
  return found ? found.index : undefined;
}

/** The start of the first whole word at or after `from`, so a snippet never opens mid-word. */
function wordStart(text: string, from: number): number {
  if (from === 0) return 0;
  const space = text.indexOf(" ", from);
  return space === -1 ? from : space + 1;
}

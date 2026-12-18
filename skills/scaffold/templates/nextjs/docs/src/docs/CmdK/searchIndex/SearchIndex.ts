import type MiniSearch from "minisearch";

import type { SearchHit } from "@/docs/CmdK/SearchHit";
import type { SearchSection } from "@/docs/CmdK/searchIndex/searchSections";
import { sectionText } from "@/docs/CmdK/searchIndex/sectionText";

/** Where the index comes from, and how it weighs and matches words. */
const searchConfig = {
  /** Where the server publishes every docs section. */
  url: "/docs/search.json",
  /** The most results a search lists. */
  resultLimit: 30,
  /** A word in a section's heading counts this many times one in its text. */
  headingBoost: 3,
  /** A word in its page's title counts this many times one in its text. */
  pageBoost: 2,
  /** How far a word may be misspelt, as a share of its letters. */
  fuzziness: 0.2,
  /** The fewest letters a word needs before a misspelling still matches it: shorter ones match as typed. */
  fuzzyFrom: 5,
};

/**
 * The docs' sections and the engine that searches them, loaded in the
 * browser the first time a reader searches. Before a query it lists the
 * pages; with one, the sections that match, best first.
 */
export class SearchIndex {
  private readonly byId: ReadonlyMap<string, SearchSection>;

  private constructor(
    private readonly sections: ReadonlyArray<SearchSection>,
    private readonly engine: MiniSearch<SearchSection>,
  ) {
    this.byId = new Map(sections.map((section) => [section.id, section]));
  }

  /**
   * Fetches every section from the server and builds the engine over them,
   * MiniSearch loaded only now, so no page pays for it before a search.
   * @param signal Aborts the fetch, when the search closes before it lands.
   */
  static async load(signal: AbortSignal): Promise<SearchIndex> {
    const sections = await SearchIndex.fetchSections(signal);
    return new SearchIndex(sections, await SearchIndex.buildEngine(sections));
  }

  /** Every page's opening, in sidebar order: what the search lists before a query. */
  pages(): SearchHit[] {
    return this.sections.filter((section) => section.heading === undefined).map((section) => ({ section, terms: [] }));
  }

  /**
   * The sections matching a query, best first, each with the words that
   * matched. Every word must match, each as the start of a word, so results
   * narrow as the reader types.
   * @param query What the reader typed, as typed.
   */
  find(query: string): SearchHit[] {
    return this.engine
      .search(query.trim())
      .slice(0, searchConfig.resultLimit)
      .flatMap((result) => {
        const section = this.byId.get(String(result.id));
        return section ? [{ section, terms: result.terms }] : [];
      });
  }

  /** The sections, as the server publishes them. */
  private static async fetchSections(signal: AbortSignal): Promise<SearchSection[]> {
    const response = await fetch(searchConfig.url, { signal });
    if (!response.ok) throw new Error(`The docs' search index answered ${response.status}.`);
    return response.json();
  }

  /** MiniSearch over the sections, weighing headings and page titles above text, matching prefixes and, past a few letters, typos. */
  private static async buildEngine(sections: ReadonlyArray<SearchSection>): Promise<MiniSearch<SearchSection>> {
    const { default: MiniSearchEngine } = await import("minisearch");
    const engine = new MiniSearchEngine<SearchSection>({
      fields: ["page", "heading", "text"],
      extractField: SearchIndex.readField,
      searchOptions: {
        boost: { heading: searchConfig.headingBoost, page: searchConfig.pageBoost },
        prefix: true,
        fuzzy: (term) => (term.length >= searchConfig.fuzzyFrom ? searchConfig.fuzziness : false),
        combineWith: "AND",
      },
    });
    engine.addAll([...sections]);
    return engine;
  }

  /** A section's field, as MiniSearch reads it: its id, page and heading as they are, its text from its blocks. */
  private static readField(section: SearchSection, field: string): string {
    if (field === "text") return sectionText(section);
    if (field === "id" || field === "page" || field === "heading") return section[field] ?? "";
    return "";
  }
}

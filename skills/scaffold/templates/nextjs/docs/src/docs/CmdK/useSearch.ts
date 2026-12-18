import { useMemo, useState } from "react";

import type { SearchHit } from "@/docs/CmdK/SearchHit";
import { useSearchIndex } from "@/docs/CmdK/searchIndex/useSearchIndex";

/** What the docs search holds while open: the query, what it found, the one highlighted, and whether the index has loaded. */
export type SearchState = {
  query: string;
  setQuery: (query: string) => void;
  hits: ReadonlyArray<SearchHit>;
  highlighted?: SearchHit;
  highlight: (hit: SearchHit | undefined) => void;
  status: "loading" | "ready" | "failed";
};

/**
 * The docs search's state: before a query, every page in sidebar order; with
 * one, the sections that match it, best first.
 * @param open Whether the search is open: the index loads the first time it is.
 */
export function useSearch(open: boolean): SearchState {
  const index = useSearchIndex(open);
  const [query, setQuery] = useState("");
  const [highlighted, highlight] = useState<SearchHit>();
  const hits = useMemo(() => {
    if (index.status !== "ready") return [];
    return query.trim() ? index.index.find(query) : index.index.pages();
  }, [index, query]);
  return { query, setQuery, hits, highlighted, highlight, status: index.status };
}

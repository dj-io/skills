import { useEffect, useState } from "react";

import { SearchIndex } from "@/docs/CmdK/searchIndex/SearchIndex";

/** Where the index stands: still loading, ready, or failed to load. */
export type SearchIndexState = { status: "loading" } | { status: "ready"; index: SearchIndex } | { status: "failed" };

/** The longest the index waits for the browser to go idle before it loads anyway, in milliseconds. */
const IDLE_TIMEOUT = 2000;

/** Calls `run` once the browser is idle after the page loads, or after `IDLE_TIMEOUT` where it can't say (Safari before 18.4); returns what cancels it. */
function whenIdle(run: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const handle = window.requestIdleCallback(run, { timeout: IDLE_TIMEOUT });
    return () => window.cancelIdleCallback(handle);
  }
  const timer = window.setTimeout(run, IDLE_TIMEOUT);
  return () => window.clearTimeout(timer);
}

/**
 * The docs' search index, loaded once the page is idle, so it's ready before
 * the reader opens the search, or at once if they open it sooner; kept from
 * then on, across pages.
 * @param open Whether the search is open: opened before the page is idle, it loads now.
 */
export function useSearchIndex(open: boolean): SearchIndexState {
  const [state, setState] = useState<SearchIndexState>({ status: "loading" });
  const [idle, setIdle] = useState(false);
  useEffect(() => whenIdle(() => setIdle(true)), []);
  const wanted = open || idle;
  useEffect(() => {
    if (!wanted || state.status !== "loading") return;
    const abort = new AbortController();
    SearchIndex.load(abort.signal).then(
      (index) => setState({ status: "ready", index }),
      () => abort.signal.aborted || setState({ status: "failed" }),
    );
    return () => abort.abort();
  }, [wanted, state.status]);
  return state;
}

import { ResultItem } from "@/docs/CmdK/Results/ResultItem";
import type { SearchHit } from "@/docs/CmdK/SearchHit";
import { searchCopy } from "@/docs/CmdK/searchCopy";
import type { SearchState } from "@/docs/CmdK/useSearch";
import { CommandGroup } from "@/ui/CommandPalette/CommandList/CommandGroup";
import { CommandList } from "@/ui/CommandPalette/CommandList/CommandList";

type SearchResultsProps = {
  search: SearchState;
  onChoose: (hit: SearchHit) => void;
};

/** What the list says with nothing in it: still loading, failed to load, or nothing matched. */
function emptyLine(status: SearchState["status"]): string {
  if (status === "loading") return searchCopy.loading;
  if (status === "failed") return searchCopy.failed;
  return searchCopy.empty;
}

/** The list beside the preview: every page before a query, the sections that match one after, or why there's nothing. */
export function Results({ search, onChoose }: SearchResultsProps) {
  return (
    <CommandList empty={emptyLine(search.status)}>
      <CommandGroup label={search.query.trim() ? searchCopy.results : searchCopy.pages}>
        {search.hits.map((hit, index) => (
          <ResultItem key={hit.section.id} hit={hit} index={index} onChoose={() => onChoose(hit)} />
        ))}
      </CommandGroup>
    </CommandList>
  );
}

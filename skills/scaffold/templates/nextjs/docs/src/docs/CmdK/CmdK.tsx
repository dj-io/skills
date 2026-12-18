"use client";

import { type ReactNode, useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import type { SearchHit } from "@/docs/CmdK/SearchHit";
import { Footer } from "@/docs/CmdK/Footer";
import { Preview } from "@/docs/CmdK/Preview/Preview";
import { Results } from "@/docs/CmdK/Results/Results";
import { searchCopy } from "@/docs/CmdK/searchCopy";
import { useSearch } from "@/docs/CmdK/useSearch";
import { CommandBody } from "@/ui/CommandPalette/CommandBody";
import { CommandInput } from "@/ui/CommandPalette/CommandInput";
import { CommandPalette } from "@/ui/CommandPalette/CommandPalette";
import { CommandTrigger } from "@/ui/CommandPalette/CommandTrigger";
import { useModifierKey } from "@/ui/CommandPalette/shortcut/useModifierKey";
import { useOpenShortcut } from "@/ui/CommandPalette/shortcut/useOpenShortcut";

/**
 * Search across the docs, from the header of every docs page: a field that
 * opens it, or ⌘K anywhere. It lists the pages, then, as the reader types,
 * the sections that match, each previewed beside the list; Enter or a click
 * opens the section where it starts.
 * @param brand The site's mark, for the footer's left end: the docs can't draw the site's own components, so the layout hands it in.
 */
export function CmdK({ brand }: { brand: ReactNode }) {
  const [open, setOpen] = useState(false);
  const search = useSearch(open);
  const router = useRouter();
  const modifier = useModifierKey();
  const toggle = useCallback(() => setOpen((was) => !was), []);
  useOpenShortcut("k", toggle);
  const choose = (hit: SearchHit) => {
    setOpen(false);
    router.push(hit.section.href);
  };
  return (
    <CommandPalette
      open={open}
      onOpenChange={setOpen}
      label={searchCopy.label}
      trigger={<CommandTrigger label={searchCopy.trigger} shortcut={`${modifier}K`} />}
      items={search.hits}
      query={search.query}
      onQueryChange={search.setQuery}
      onHighlight={search.highlight}
    >
      <CommandInput label={searchCopy.label} placeholder={searchCopy.placeholder} closeLabel={searchCopy.close} />
      <CommandBody list={<Results search={search} onChoose={choose} />} preview={<Preview hit={search.highlighted} />} previewLabel={searchCopy.preview} />
      <Footer brand={brand} />
    </CommandPalette>
  );
}

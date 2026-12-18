import type { ReactNode } from "react";

import { docsCopy } from "@/docs/docsCopy";
import { styles } from "@/docs/Docs.styles";
import { Sidebar } from "@/docs/Sidebar/Sidebar";
import { OnThisPage } from "@/docs/OnThisPage/OnThisPage";
import type { TocEntry } from "@/docs/md/parseDocsMarkdown";
import { Box } from "@/ui/primitives/Box/Box";
import { Column } from "@/ui/primitives/Column/Column";

type DocsProps = {
  /** The open page's slug, lit in the page list; none while the page is still resolving. */
  active?: string;
  /** The page's headings, listed on the right on wide screens; without them, the article takes their column too. */
  toc?: ReadonlyArray<TocEntry>;
  children: ReactNode;
};

/** The docs' three columns: the page list, the article, and the page's headings, the side columns staying in view as the article scrolls. */
export function Docs({ active, toc, children }: DocsProps) {
  return (
    <Column xstyle={styles.shell}>
      <Box as="aside" aria-label={docsCopy.pagesLabel} paddingBlock="xl" overflow="scroll" xstyle={[styles.side, styles.sidebar]}>
        <Sidebar active={active} />
      </Box>
      <Box as="main" paddingBlock="page" xstyle={[styles.main, toc === undefined && styles.wide]}>
        {children}
      </Box>
      {toc !== undefined && (
        <Box as="aside" aria-label={docsCopy.onThisPage} paddingBlock="xl" overflow="scroll" xstyle={[styles.side, styles.toc]}>
          <OnThisPage entries={toc} />
        </Box>
      )}
    </Column>
  );
}

import type { SearchSection } from "@/docs/CmdK/searchIndex/searchSections";

/** Where a section sits in the docs, as a result and its preview name it: its group, then its page when it's a heading on one. */
export function sectionBreadcrumb(section: SearchSection): string {
  return section.heading === undefined ? section.group : `${section.group} › ${section.page}`;
}

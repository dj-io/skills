/** A page in the docs' sidebar, by its slug. */
export type DocsNavPage = { slug: string };

/**
 * The docs' pages in sidebar order, under their group. A slug names the page's
 * URL (`/docs/quickstart`) and, with its group, its folder and Markdown
 * (`GetStarted/Quickstart/quickstart.md`); `overview` is the docs' home, at `/docs`.
 */
export const docsNav: ReadonlyArray<{ group: string; pages: ReadonlyArray<DocsNavPage> }> = [
  {
    group: "Get started",
    pages: [{ slug: "overview" }, { slug: "quickstart" }],
  },
];

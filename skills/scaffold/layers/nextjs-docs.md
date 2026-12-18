# Docs layer (Next.js)

Docs at `/docs`, written in Markdown and drawn by the docs feature's own components: a sidebar of groups and pages, a reading column, the page's headings on the right, ⌘K search across every section, code samples in tabs that follow the reader's language, and every page served as Markdown, with `/llms.txt` and `/llms-full.txt`. `DOCS.md` is the standard each page is written to.

## Adds

```
src/app/(docs)/           layout (the header with ⌘K), not-found, docs/page (the overview), docs/[slug]/page,
                          docs/search.json, docs-markdown/[slug] (each page's .md); src/app/llms.txt, llms-full.txt
src/docs/                 Docs (the three columns), Sidebar/, OnThisPage/
  GetStarted/             Overview/ (overview.md, then Explore/: every page by group), Quickstart/ (quickstart.md, firstRequest.ts)
  catalog/                docsNav (the pages in order), docsPages (slug → component), docsCatalog (reads and parses them)
  md/                     parseDocsMarkdown, codeSample, sdkLanguages, snippets/ ({{name}} placeholders), primitives/
  CmdK/                   the ⌘K search: searchIndex/, Results/, Preview/, match/
src/ui/                   Tabs/, CommandPalette/, DataTable/, code/ (Shiki, server only), primitives/Kbd, primitives/VisuallyHidden
next.config.ts            replaces base: rewrites /docs/<slug>.md to the Markdown route
tests/rules/structure/    docsPages.test.ts: every listed page has its folder, Markdown and component
tests/e2e/docs/           every page renders, serves its Markdown and links to headings that exist; ⌘K finds,
                          previews and opens a section within budget; axe in both schemes
tests/e2e/sitePages.ts    replaces base: the audits visit every docs page too
DOCS.md                   when something earns a group, page or section; the order of a page; how it's written
```

## Steps

1. Fill in who the docs are for in `DOCS.md`.
2. Set the languages samples are written in, in `src/docs/md/sdkLanguages.ts`, and write the first request in each, in `src/docs/GetStarted/Quickstart/firstRequest.ts`. If there's one language, keep one. A language Shiki must highlight goes in `src/ui/code/highlight/tokenize.ts`, and its logo in `src/ui/code/LanguageMark.tsx`.
3. Rewrite `overview.md` and `quickstart.md` for the product, following `DOCS.md`.
4. If the request outlines the docs, add each page as `DOCS.md`'s "Adding a page" says: its slug in `catalog/docsNav.ts`, its folder with its Markdown and a one-line component, and its entry in `catalog/docsPages.ts`.
5. If the site is a dev site, add a "Read the docs" action to `src/marketing/Hero/HeroActions.tsx`, its words in `heroCopy.ts`.
6. Keep the ⌘K tests' query (`tests/e2e/docs/cmdK/`) on a heading that exists. It searches for "Step 1: Get a key" in the quickstart.

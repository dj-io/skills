# Next.js recipe

For marketing sites, landing pages, and dev sites with docs. Modelled on `www`, the JAC site and docs: its layout, rules, rules tests and e2e suite, without its product.

## Stack

Fixed. Don't ask about these.

- Next.js 16 App Router on Turbopack (`cacheComponents`), React 19, TypeScript
- Bun: installs, runs the scripts and runs the rules tests (`bun test`). Never npm, yarn or pnpm
- StyleX compiled by `@stylexswc` (Rust/SWC, no Babel), one config shared by both compilers
- Motion (`LazyMotion strict`, `m.*`)
- Base UI for interactive controls, wrapped under `ui/` (added by the `docs` layer, or when a control first needs it)
- Playwright on the local Chrome for e2e, accessibility (axe), layout shift, Lighthouse and screenshots

## Layers

| Layer | Add when the request mentions | Notes |
|---|---|---|
| `docs` | docs, guides, a dev site, an API or SDK to document | `layers/nextjs-docs.md` |
| `auth` | sign-in, accounts, a dashboard, gated content, OAuth | `layers/nextjs-auth.md` |

A marketing or landing site with neither signal gets the base only.

## Steps

1. Copy the templates:
   `node <this skill's folder>/bin/scaffold.mjs --recipe nextjs --name <name> --target <folder> [--layers docs,auth]`
2. `cd <folder> && bun install`
3. Fit the site to the request:
   - `src/site/product.ts`: the name, tagline, summary and description. Every other page reads its words from here.
   - `src/site/routes.ts`: the real contact address.
   - Every `TODO(scaffold)` line (`grep -rn "TODO(scaffold)" .`): what the site is for, in `AGENTS.md`, `ARCHITECTURE.md` and `README.md`, and with the `docs` layer, who the docs are for in `DOCS.md`.
4. For each section of the home page the request names, add `src/marketing/<Section>/` with its entry component and its copy in a `.ts` file beside it, and render it in `src/app/(marketing)/page.tsx`, in page order. Add its title to `headings` in `tests/e2e/marketing/sections.spec.ts`. Don't add sections the request didn't name.
5. Do each layer's steps.
6. Map what you added in `ARCHITECTURE.md`: a line per module in its tree, the home page's sections in order, and a glossary row for each word the site names.
7. `bun run verify` must pass. It runs typecheck, lint, the rules tests and the build.
8. If Chrome is installed, run `bun run test:e2e`, then `bunx playwright test --project visual --update-snapshots` to write the first screenshots. Look over what it wrote.
9. `git init && git add -A && git commit -m "Scaffold <name> from the nextjs recipe"`

## What the template gives you

```
src/app/          routes only: (marketing)/ (layout and home page), the 404, the icon
src/marketing/    the home page, a folder per section: Hero/ (Hero, HeroActions, heroCopy)
src/site/         the frame: Header/ (Nav, NavLink, navLinks), Footer/, Logo/ (Logo, Wordmark),
                  NotFound/, product.ts, routes.ts
src/ui/           tokens/ (*.stylex.ts), primitives/ (Box, Stack, Text, Heading, Column, Body,
                  Button, Link, TextLink, Section, Eyebrow, PrimitiveProps), motion/ (MotionProvider, Reveal,
                  transition), fonts/, global/ (reset.css, stylex.css)
tests/rules/      the conventions as tests, read from the source with the TypeScript compiler:
                  structure/ idioms/ unix/ styling/, and the readers they share
tests/e2e/        the production build in Chrome: marketing/ site/ audits/ (axe, layout shift,
                  Lighthouse); budgets.ts and sitePages.ts (the pages every audit visits)
tests/visual/     every part of each page against its screenshot
eslint.config.mjs Next's rules, StyleX's, Motion's import ban, and the import directions
AGENTS.md         the project's commands, then typescript-conventions + nextjs-conventions
                  (per conventions.json); Cursor reads it
CLAUDE.md         one line, @AGENTS.md, so Claude Code reads the same file
ARCHITECTURE.md   the map: purpose, tree, pages, glossary, tests
scaffold.json     recipe and layers used, for later skills
```

Layers add to shared files through slots: routes and nav links, the ARCHITECTURE.md tree, the tokens they read (`__COLOR_TOKENS__`, `__MEDIA__`, `__LAYERS__`, `__EASINGS__`, `__DURATIONS__`), and e2e budgets. A slot no layer fills is removed.

## Constraints behind the template

These were found by building it. Keep them unless you've re-tested:

- `stylex.config.mjs` holds every StyleX option, and both `next.config.ts` (the Turbopack loader) and `postcss.config.mjs` (the CSS extractor) import it. If their options differ, class names and variable hashes diverge and styles vanish without an error.
- The config uses `process.cwd()`, not `import.meta.dirname`: Turbopack bundles `postcss.config.mjs` and leaves it undefined.
- Under Turbopack, StyleX CSS is extracted into `src/ui/global/stylex.css`, which holds the `@stylex;` directive. Remove it and styles disappear.
- `typecheck` runs `next typegen` first: `LayoutProps` and `PageProps` are generated types, missing until it runs.
- A token nothing reads fails the rules tests, so the base ships only the tokens its pages read, and each layer fills in the ones it needs through slots.
- With `cacheComponents`, Next prerenders a GET route handler at build unless it reads request data first. The auth routes read the session cookie before anything else.
- Playwright reuses a server already on :3100 outside CI. If another app is on that port, the e2e suite tests it instead: stop it, or change `PORT` in `playwright.config.ts`.
- `ignoreScripts` and `trustedDependencies` let `sharp` and `unrs-resolver` run their install scripts under Bun.

To upgrade: bump the versions in a scaffolded project. Once `bun run verify` and `bun run test:e2e` pass, copy them into `templates/nextjs/base/package.json` and each layer's `layer.json`. Versions are pinned, as `www` pins them.

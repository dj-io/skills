# __APP_NAME__

TODO(scaffold): what this site is for and who reads it, in a paragraph.

Next.js 16 App Router on Turbopack, React 19, TypeScript, Bun, StyleX (Rust/SWC compiler, no Babel), Motion. Created with `/scaffold`: `scaffold.json` records the recipe and layers.

```bash
bun install
bun run dev          # localhost:3000
bun run check        # tsc + eslint. Run before calling anything done.
bun run test:rules   # the rules below, as tests (fast)
bun run verify       # check, rules tests and a production build
bun run test:e2e     # production build, then every section, the 404, accessibility, layout shift, Lighthouse
bun run test:visual  # production build, then every part of the page against its screenshot
```

Use `bun` / `bunx`. Never npm, yarn, or pnpm.

[ARCHITECTURE.md](ARCHITECTURE.md) is the map of this site: what each module holds, and the words it uses. This file is the law. Rules marked **(checked)** fail ESLint or `bun run test:rules`; the rest are judgment calls, and you own them. To assess a file's legibility (whether a developer can tell what it does from its exports and names alone), run `/legibility <file>`.

__CONVENTIONS__

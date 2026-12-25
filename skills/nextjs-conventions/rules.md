## Next.js conventions

These build on the TypeScript and React conventions above: package by feature, named components, Base UI and the StyleX design system all apply as written there. These add where each module lives in a Next.js app, and Next's own idioms. Every change follows them. When they conflict with convenience, they win.

### Structure

The site's own frame (`site/`: what's on every page, the 404, what the brand looks like) is a module, and each surface a visitor reads (`marketing/`, `docs/`, `account/`) is a feature module. Each sits directly under `src/`.

```
src/
  app/          Routes only. A route group per surface: (marketing), (docs), ...
  marketing/    The home page. Each section is a sub-module, in page order: Hero/, ...
  docs/         The docs, mirroring their sidebar: a folder per group, then per page.
  account/      Session and sign-in: the seam auth plugs into.
  site/         The site's own frame and identity: Header/ Footer/ NotFound/ Logo/, product.ts (name, tagline, facts), routes.ts (every URL it links to)
  ui/           Design system and engines. Knows nothing about the site.
    tokens/       *.stylex.ts design tokens
    primitives/   Box (every styling prop on the tokens), and on it Stack, Text, Heading, Column; Button, Link, TextLink, Section, ...
    motion/       Motion provider, transition presets, Reveal
    Tabs/ CommandPalette/ code/ ...   Kits: accessible controls on Base UI, the code highlighter, engines
    fonts/ global/
scripts/        Offline tools, never shipped.
tests/          rules/ (these rules, as tests), e2e/ (the production build in a browser, a folder per surface or concern), visual/ (every part against its screenshot).
```

- Modules that pull large libraries (Shiki, icon sets) are `import "server-only"` and hand plain strings or tokens to the client.
- Dependencies point one way: `app → feature modules → ui`, and feature modules never import `app/`. Inside `src/`, import by the `@/` alias only. **(checked)**

New concept? New module under `src/`. New section? New folder under `marketing/`.

### Next.js idioms

- Server Components by default. Add `"use client"` only to the smallest leaf that needs state, effects, or browser APIs, and pass Server Components through it as `children` (see `ui/motion/Reveal.tsx`). Never mark a route or a section as a client component to animate one element. **(checked)**
- Route files export only the names Next reads (`default`, `metadata`, `generateStaticParams`, `GET`, …), each with a JSDoc and a body of one statement that hands off to a feature module, with no callback, branch or loop of their own. **(checked)**
- Prefer platform features: `next/font`, `next/image`, Metadata API, route segments. Links go through `ui/primitives/Link/Link.tsx`, which wraps `next/link`. Read `node_modules/next/dist/docs/` before using a Next API you are not sure of; this version differs from older training data.

### StyleX under Turbopack

`stylex.config.mjs` is shared by the Turbopack loader (`next.config.ts`) and the PostCSS extractor (`postcss.config.mjs`). Both must see identical options or class names and variable hashes diverge and styles vanish without an error. Change StyleX options only in `stylex.config.mjs`. Under Turbopack the CSS lands in `ui/global/stylex.css`, which holds the `@stylex;` directive: remove it and every style disappears.

### Motion

- `MotionProvider` wraps the app in `LazyMotion strict` with `domAnimation` loaded after hydration. Animate with `import * as m from "motion/react-m"`; `motion.*` throws at runtime and is blocked by ESLint. **(checked)**
- Animated elements are client leaves. Wrap server content in a motion primitive (`Reveal`) rather than converting the parent.
- Durations and curves come from `ui/motion/transition.ts` (JS) and `ui/tokens/motion.stylex.ts` (CSS). They mirror each other; change both together.
- Animate `opacity` and `transform` only. Respect reduced motion: `MotionConfig reducedMotion="user"` and the reset handle the defaults; don't override them.

### Before done

- `bun run check` and `bun run test:rules` pass, and `bun run build` passes when config, tokens, or routes changed (`bun run verify` runs all three). Run `bun run test:e2e` for anything that touches a section, colours or layout, and `bun run test:visual` for anything that changes how a part of the page looks.
- The React conventions' checklist holds, and there's no new `"use client"` above a leaf.
- No drive-by refactors and no "clean up later" left in the change.
- If the project has docs, a docs change follows `DOCS.md`.

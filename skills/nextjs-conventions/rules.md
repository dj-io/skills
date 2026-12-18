## Next.js conventions

These build on the TypeScript conventions above. Every change follows them. When they conflict with convenience, they win.

### Structure: package by feature

Code is grouped by what it is about, not by what kind of file it is, so the tree mirrors the site: the site's own frame (`site/`: what's on every page, the 404, what the brand looks like) is a module, each surface a visitor reads (`marketing/`, `docs/`, `account/`) is a module, each part they can point at is a folder inside it, and a part's own parts are folders inside that. There is no top-level `components/`, `hooks/`, `utils/`, `types/` or `lib/`, and no catch-all module (`common/`, `shared/`). Each feature module sits directly under `src/`.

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

`ARCHITECTURE.md` maps the project's own tree, one line per module, and keeps its glossary. Update it in the same change that adds or moves a module.

- Data and copy live in plain `.ts` files beside the components that render them (`heroCopy.ts`, `questions.ts`, `pricing.ts`). Components never hardcode product facts, nor words, in their text or their props (`label="…"`). **(checked)**
- Modules that pull large libraries (Shiki, icon sets) are `import "server-only"` and hand plain strings or tokens to the client.
- Dependencies point one way: `app → feature modules → ui`. `ui/` never imports from the site; feature modules never import `app/`. A feature module may read another's model (`marketing` reads `billing`), never its components: only `ui/`'s components are shared. Inside `src/`, import by the `@/` alias only. **(checked)**
- Every module is reachable from a route, a script or a test. Nothing is dead. **(checked)**

**Where code goes.** Feature-driven all the way down for anything with meaning on the site: a section, a scene, a mark, the motion of one object. `ui/` is the site-agnostic toolkit: the design system and the engines. A whole kit stays together in `ui/` even when one feature uses it today; a helper tuned to one feature lives with that feature, and moves to `ui/` only once a second one needs it. Inside a kit, group by concern (`SolidStage/camera/`, `SolidStage/pointer/`), not by file type.

A folder holds a component's parts once it has more than a few: the folder is named for the component, its entry file (`ToolCallsTable/ToolCallsTable.tsx`) comes first, and each part with parts of its own gets its own folder in turn. One concern per folder: a section's folder holds what that section shows, one subfolder per part a visitor can point at (a card, a scene), so the page maps onto the tree.

New concept? New module under `src/`. New section? New folder under `marketing/`.

### Next.js and React idioms: compose small components

- Server Components by default. Add `"use client"` only to the smallest leaf that needs state, effects, or browser APIs, and pass Server Components through it as `children` (see `ui/motion/Reveal.tsx`). Never mark a route or a section as a client component to animate one element. **(checked)**
- Route files export only the names Next reads (`default`, `metadata`, `generateStaticParams`, `GET`, …), each with a JSDoc and a body of one statement that hands off to a feature module, with no callback, branch or loop of their own. **(checked)**
- Build UI from small components. A section composes primitives; a primitive does one visual job. If a component's JSX needs a comment to separate its parts, those parts are components.
- Named components, all the way down. A component composes named components, not runs of bare `div`s and `span`s: a group of elements that draws one thing (a header, a row, a card, a list) is its own named component, so reading a component top-down reads the page. A named component that is itself a run of bare elements is split again into the parts a reader can point at; refactoring from the top usually leaves components made of several more. A component nests bare elements at most 2 deep and uses at most 6. **(checked)**
- DRY. No style or combination of elements is written twice. The second time it appears, it becomes a named primitive or part, or a variant prop on an existing one (`Column`, `fill="frosted"`, `TextLink shape="row"`). The same goes for logic: repeated steps become one named function.
- Props are the API. Variant props backed by a style map (`tone="muted"`, `gap="lg"`) over booleans that interact, with the prop's type derived from the map, so the map is the source of truth. Data flows in through props; nothing in `ui/` reaches into a feature module.
- Prefer platform features: `next/font`, `next/image`, Metadata API, route segments. Links go through `ui/primitives/Link/Link.tsx`, which wraps `next/link`. Read `node_modules/next/dist/docs/` before using a Next API you are not sure of; this version differs from older training data.
- Interactive controls with real behaviour (dialog, popover, menu, tooltip, combobox, tabs, a mobile nav drawer) are built on [Base UI](https://base-ui.com) (`@base-ui/react`), not by hand: focus trapping, dismissal, positioning and announcements are where hand-rolled controls break. Wrap each part in a component under `ui/` (`ui/Tabs/`, `ui/CommandPalette/`), styled with StyleX through `stylex.props`; feature code imports the wrapper, never Base UI. A style that follows a part's state (highlighted, opening) comes through its `render` prop and Base UI's `mergeProps`, since components take no `className`.

### Styling: StyleX

StyleX is the only styling channel. No Tailwind, no CSS Modules, no inline `style`, no `className` strings. **(checked)** The one hand-written CSS file is `ui/global/reset.css`.

**Tokens** (`src/ui/tokens/*.stylex.ts`)
- `defineVars` for values that can change by theme or context: `color`, `space`, `radius`, typography, `layout`, motion timing.
- `defineConsts` for compile-time values: `media` breakpoints, `container` queries, stacking `layer`s. Condition keys must come from these token files: a local const as a key crashes the StyleX ESLint rule.
- Colors are semantic roles (`ink`, `inkMuted`, `canvas`, `accent`), never palette names. Components never contain a raw color, size, or duration; add or reuse a token. **(checked, for colours)**
- Every token is read somewhere: one nothing reads is deleted. **(checked)**
- Text tokens hold 4.5:1 contrast on `canvas`, `surface` and `surfaceRaised` in both schemes; check before changing one. Brand marks are artwork and keep their own colours.
- Token files end in `.stylex.ts` and only export `defineVars`/`defineConsts`. **(checked)**

**`ui/` holds every look.** `ui/` is the design system: every look the site has is a named element there (primitives like `Text`, `Stack` and `Column`, kits like `CommandPalette` and `DataTable`), with variant props for its versions. Feature components and routes only compose those elements, so no look is defined twice, or anywhere but `ui/`.
- `Box` is the base: any element (`as`), with every token-driven style as a prop: padding, margins, `radius`, `fill` (a background and the ink that reads on it, paired, never hand-picked), `border`, `position`, `overflow`, `shadow`, and sizes (`width={148}`, `maxWidth="44ch"`). `Stack` (flex: `direction`, `gap`, `align`, `justify`, `wrap`), `Text` (`size`, `tone`, `weight`, `mono`, ...) and `Heading` are each a `Box` with their own props on top, so every Box prop works on them too.
- A feature component writes no `stylex.create`. Placement the primitives' props don't cover (a grid's columns, a sticky offset, a breakpoint's `display`) goes in its sibling `Name.styles.ts`, which exports one documented `styles` object that only `Name.tsx` imports. `ui/` has no styles files. **(checked)**
- Outside `ui/`, styles only place. A feature's `Name.styles.ts` sets where its elements sit and how they lay out their children: `display` and `visibility`, `position`, insets and `zIndex`, margins and gaps, widths and heights, flex and grid, alignment and order, at any breakpoint. Colour, background, border, radius, shadow, type, padding, overflow, transitions, keyframes, and hover, focus and theme states are looks: each belongs to a `ui/` element, or a new variant of one. **(checked)**
- In `ui/`, `stylex.create` sits at the bottom of the file, after the component. One `styles` object for fixed styles, plus one map per variant prop (`sizeStyles`, `toneStyles`). Derive variant prop types from the map: `size?: keyof typeof sizeStyles`. The style map is the single source of truth for the API.
- Every primitive accepts `xstyle?: StyleXStyles` and passes it last to `stylex.props`, so the caller wins. Use `PrimitiveProps<E, Own>` (`ui/primitives/PrimitiveProps.ts`) for components that take `as`; it removes `className`/`style` and types `ref` for the rendered element.
- Override from outside with props or `xstyle`, never by wrapping in a styled `div`.
- Conditions go inside the property: `{ padding: { default: space.md, [media.md]: space.xl } }`. Not nested selector blocks.
- Conditional styles are `cond && styles.x` inside `stylex.props`. No string concatenation, no runtime style objects.

**Build pipeline.** `stylex.config.mjs` is shared by the Turbopack loader (`next.config.ts`) and the PostCSS extractor (`postcss.config.mjs`). Both must see identical options or class names and variable hashes diverge and styles vanish without an error. Change StyleX options only in `stylex.config.mjs`. Under Turbopack the CSS lands in `ui/global/stylex.css`, which holds the `@stylex;` directive: remove it and every style disappears.

### Motion

- `MotionProvider` wraps the app in `LazyMotion strict` with `domAnimation` loaded after hydration. Animate with `import * as m from "motion/react-m"`; `motion.*` throws at runtime and is blocked by ESLint. **(checked)**
- Animated elements are client leaves. Wrap server content in a motion primitive (`Reveal`) rather than converting the parent.
- Durations and curves come from `ui/motion/transition.ts` (JS) and `ui/tokens/motion.stylex.ts` (CSS). They mirror each other; change both together.
- Animate `opacity` and `transform` only. Respect reduced motion: `MotionConfig reducedMotion="user"` and the reset handle the defaults; don't override them.

### Before done

- `bun run check` and `bun run test:rules` pass, and `bun run build` passes when config, tokens, or routes changed (`bun run verify` runs all three). Run `bun run test:e2e` for anything that touches a section, colours or layout, and `bun run test:visual` for anything that changes how a part of the page looks.
- New UI is in the right layer (`app` / a feature module / `ui`) and imports only downward.
- No raw values where a token exists, no `className`/`style` props, no `stylex.create` in a feature component, no look outside `ui/`, no new `"use client"` above a leaf.
- `ARCHITECTURE.md` maps any module added or moved, and its glossary has any new word.
- No drive-by refactors and no "clean up later" left in the change.
- If the project has docs, a docs change follows `DOCS.md`.

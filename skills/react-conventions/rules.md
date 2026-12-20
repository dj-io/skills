## React conventions

These build on the TypeScript conventions above, and cover the views of any React app. The framework's conventions that follow (Next.js, Electron) say where each module lives and add their own rules. Every change follows them. When they conflict with convenience, they win.

Rules marked **(React)** are React's idioms. In a project whose views use another framework (Vue, Svelte), follow that framework's equivalent; `scaffold.json` and `AGENTS.md` say which.

### Structure: package by feature

Code is grouped by what it is about, not by what kind of file it is, so the tree mirrors the app: each thing a user can point at (a surface, a section, a settings pane) is a module, each part of it is a folder inside it, and a part's own parts are folders inside that. There is no top-level `components/`, `hooks/`, `utils/`, `types/` or `lib/`, and no catch-all module (`common/`, `shared/`).

- Data and copy live in plain `.ts` files beside the components that render them (`heroCopy.ts`, `appearanceCopy.ts`, `pricing.ts`). Components never hardcode product facts, nor words, in their text or their props (`label="…"`). **(checked)**
- Dependencies point one way: the app's entry and frame → feature modules → `ui/`. `ui/` never imports from the app. A feature module may read another's model, never its components: only `ui/`'s components are shared. Import by the project's aliases only, never a relative path. **(checked)**
- Every module is reachable from an entry, a route, a script or a test. Nothing is dead. **(checked)**
- `ARCHITECTURE.md` maps the project's tree, one line per module, and keeps its glossary. Update it in the same change that adds or moves a module.

**Where code goes.** Feature-driven all the way down for anything with meaning in the app: a section, a scene, a mark, the motion of one object. `ui/` is the app-agnostic toolkit: the design system and the engines. A whole kit stays together in `ui/` even when one feature uses it today; a helper tuned to one feature lives with that feature, and moves to `ui/` only once a second one needs it. Inside a kit, group by concern (`SolidStage/camera/`, `SolidStage/pointer/`), not by file type.

A feature's entry component (`Appearance/Appearance.tsx`, `ToolCallsTable/ToolCallsTable.tsx`) composes its parts and comes first in its folder. A folder holds a component's parts once it has more than a few, and each part with parts of its own gets its own folder in turn. One concern per folder, so the screen maps onto the tree.

### Compose small components

- Build UI from small components. A section composes primitives; a primitive does one visual job. If a component's JSX needs a comment to separate its parts, those parts are components.
- Named components, all the way down. A component composes named components, not runs of bare `div`s and `span`s: a group of elements that draws one thing (a header, a row, a card, a list) is its own named component, so reading a component top-down reads the screen. A named component that is itself a run of bare elements is split again into the parts a reader can point at; refactoring from the top usually leaves components made of several more. A component nests bare elements at most 2 deep and uses at most 6. **(checked)**
- DRY. No style or combination of elements is written twice. The second time it appears, it becomes a named primitive or part, or a variant prop on an existing one (`Column`, `fill="frosted"`, `TextLink shape="row"`). The same goes for logic: repeated steps become one named function.
- Props are the API. Variant props backed by a style map (`tone="muted"`, `gap="lg"`) over booleans that interact, with the prop's type derived from the map, so the map is the source of truth. Data flows in through props; nothing in `ui/` reaches into a feature module.
- Interactive controls with real behaviour (dialog, popover, menu, tooltip, combobox, tabs, a radio group, a mobile nav drawer) are built on [Base UI](https://base-ui.com) (`@base-ui/react`), not by hand: focus trapping, dismissal, positioning and announcements are where hand-rolled controls break. Wrap each part in a component under `ui/` (`ui/Tabs/`, `ui/SegmentedControl/`), styled with StyleX through `stylex.props`; feature code imports the wrapper, never Base UI. A style that follows a part's state (highlighted, opening) comes through its `render` prop and Base UI's `mergeProps`, since components take no `className`. **(React)**

### Styling: StyleX

StyleX is the only styling channel. No Tailwind, no CSS Modules, no inline `style`, no `className` strings. **(checked)** The one hand-written CSS file is `ui/global/reset.css`.

**Tokens** (`ui/tokens/*.stylex.ts`)
- `defineVars` for values that can change by theme or context: `color`, `space`, `radius`, typography, `layout`, motion timing.
- `defineConsts` for compile-time values: `media` breakpoints, `container` queries, stacking `layer`s. Condition keys must come from these token files: a local const as a key crashes the StyleX ESLint rule.
- Colors are semantic roles (`ink`, `inkMuted`, `canvas`, `accent`), never palette names. Components never contain a raw color, size, or duration; add or reuse a token. **(checked, for colours)**
- Every token is read somewhere: one nothing reads is deleted. **(checked)**
- Text tokens hold 4.5:1 contrast on `canvas`, `surface` and `surfaceRaised` in both schemes; check before changing one. Brand marks are artwork and keep their own colours.
- Token files end in `.stylex.ts` and only export `defineVars`/`defineConsts`. **(checked)**

**`ui/` holds every look.** `ui/` is the design system: every look the app has is a named element there (primitives like `Text`, `Stack` and `Column`, kits like `CommandPalette` and `SegmentedControl`), with variant props for its versions. Feature components and routes only compose those elements, so no look is defined twice, or anywhere but `ui/`.
- `Box` is the base: any element (`as`), with every token-driven style as a prop: padding, margins, `radius`, `fill` (a background and the ink that reads on it, paired, never hand-picked), `border`, `position`, `overflow`, `shadow`, and sizes (`width={148}`, `maxWidth="44ch"`). `Stack` (flex: `direction`, `gap`, `align`, `justify`, `wrap`), `Text` (`size`, `tone`, `weight`, `mono`, ...) and `Heading` are each a `Box` with their own props on top, so every Box prop works on them too.
- A feature component writes no `stylex.create`. Placement the primitives' props don't cover (a grid's columns, a sticky offset, a breakpoint's `display`) goes in its sibling `Name.styles.ts`, which exports one documented `styles` object that only `Name.tsx` imports. `ui/` has no styles files. **(checked)**
- Outside `ui/`, styles only place. A feature's `Name.styles.ts` sets where its elements sit and how they lay out their children: `display` and `visibility`, `position`, insets and `zIndex`, margins and gaps, widths and heights, flex and grid, alignment and order, at any breakpoint. Colour, background, border, radius, shadow, type, padding, overflow, transitions, keyframes, and hover, focus and theme states are looks: each belongs to a `ui/` element, or a new variant of one. **(checked)**
- In `ui/`, `stylex.create` sits at the bottom of the file, after the component. One `styles` object for fixed styles, plus one map per variant prop (`sizeStyles`, `toneStyles`). Derive variant prop types from the map: `size?: keyof typeof sizeStyles`. The style map is the single source of truth for the API.
- Every primitive accepts `xstyle?: StyleXStyles` and passes it last to `stylex.props`, so the caller wins. Use `PrimitiveProps<E, Own>` (`ui/primitives/PrimitiveProps.ts`) for components that take `as`; it removes `className`/`style` and types `ref` for the rendered element. **(React)**
- Override from outside with props or `xstyle`, never by wrapping in a styled `div`.
- Conditions go inside the property: `{ padding: { default: space.md, [media.md]: space.xl } }`. Not nested selector blocks.
- Conditional styles are `cond && styles.x` inside `stylex.props`. No string concatenation, no runtime style objects.

### Before done

- New UI is in the right layer (the app's frame / a feature module / `ui`) and imports only downward.
- No raw values where a token exists, no `className`/`style` props, no `stylex.create` in a feature component, no look outside `ui/`.
- `ARCHITECTURE.md` maps any module added or moved, and its glossary has any new word.

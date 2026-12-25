# Electron recipe

For desktop apps on macOS, Windows and Linux. The package layout follows t3code (main, renderer and the contract between them as separate packages), the packaging follows grit-desktop, and the views follow the same React and StyleX rules as the `nextjs` recipe.

## Stack

Fixed. Don't ask about these.

- Electron 45, built by electron-vite 6 on Vite 8: Rolldown bundles and Oxc transforms, so there's no Babel and no webpack
- Bun workspaces: `apps/desktop` (main), `apps/renderer` (views), `packages/contracts` (what crosses). Bun installs, runs the scripts and runs the rules tests. Never npm, yarn or pnpm
- StyleX compiled by `@stylexswc/unplugin` (Rust/SWC), Base UI for interactive controls, wrapped under `ui/`
- SQLite through Node's built-in `node:sqlite`, in its own utility process: no native module to rebuild per platform
- A generic bridge: a feature declares a contract, main implements it, and the renderer mirrors its state. No hand-written IPC
- electron-builder 26: dmg and zip (macOS, arm64 and x64), nsis (Windows), AppImage and deb (Linux), Electron fuses, hardened runtime, notarization through an App Store Connect API key
- Playwright's Electron driver for e2e and axe; GitHub Actions for CI and tagged releases

**Bundler.** Vite is the build: the template, electron-vite and the hot reload all rest on it. If the user asks why, or asks to compare, show this and keep Vite unless they insist (then stop: this recipe has no other build):

| Bundler | Written in | Dev server | Production build | For Electron |
|---|---|---|---|---|
| Vite 8 | Rust (Rolldown bundles, Oxc transforms) | Serves source as native ES modules: starts in well under a second, HMR touches one module | Rolldown, a Rust Rollup | electron-vite builds main, preload and renderer from one config, and restarts or reloads each on change |
| Rsbuild (Rspack) | Rust, webpack-compatible API | Bundles before serving: fast, slower to start than Vite on large apps | Rspack | No Electron integration as complete as electron-vite: main and preload need their own wiring. Worth it mainly to reuse webpack config or loaders |

Turbopack runs only inside Next.js.

## Questions

Ask each of these the request doesn't settle, together in one prompt, recommended option first:

| Question | Options | Effect |
|---|---|---|
| View framework | React (Recommended), Vue, Svelte, or another | Not React: do "Other frameworks" below |
| Idioms (ask only when not React) | DJ's idioms, carried over (Recommended); the framework's own | See "Other frameworks" |
| View state | Zustand (Recommended), or the user's own choice | Their own: see "Another state library" |
| Release storage | Cloudflare R2 (Recommended: no egress fees on downloads), Amazon S3, none yet | Layers `updates,r2`, `updates,s3`, or none |

With no storage, the release workflow still builds and signs every platform and keeps the installers as the run's artifacts, and the app has no auto-update. Adding storage later means rerunning neither: copy the `updates` layer and one storage layer's files and slots by hand, from `templates/electron/`.

## Layers

| Layer | Adds | Notes |
|---|---|---|
| `updates` | electron-updater, `main/app/Updates.ts` | `layers/electron-updates.md`. Required by the storage layers; never chosen alone |
| `s3` | `publish:` to an S3 bucket, its release secrets, README setup | `layers/electron-s3.md` |
| `r2` | `publish:` to an R2 bucket (public URL for updates, S3 endpoint for uploads), its secrets, README setup | `layers/electron-r2.md` |

## Steps

1. Copy the templates:
   `node <this skill's folder>/bin/scaffold.mjs --recipe electron --name <name> --target <folder> [--layers updates,r2 | --layers updates,s3]`
2. `cd <folder> && bun install`. Electron downloads its binary on first run, not at install.
3. Fit the app to the request:
   - `electron-builder.yml`: `appId` (reverse-DNS: it names the app's data folder, so it never changes after release), `productName`, `linux.maintainer`.
   - `package.json`: `description`. `apps/renderer/src/app/appCopy.ts`: the app's display name.
   - Every `TODO(scaffold)` line (`grep -rn "TODO(scaffold)" .`): what the app is for, in `AGENTS.md`, `ARCHITECTURE.md` and `README.md`.
4. For each feature the request names, add it in all three packages, the same name in each:
   - `packages/contracts/src/<feature>/<feature>Contract.ts`: its state and calls, with zod schemas. Register it in `contracts.ts`.
   - `apps/desktop/src/main/<feature>/<Feature>.ts`: the entry class implementing `Feature<typeof <feature>Contract>`, constructing the classes that own its work. Pass it to the `Bridge` in `main/app/DesktopApp.ts`. Main won't compile until you do.
   - `apps/renderer/src/<feature>/<Feature>.tsx`: the entry component, reading `mirrors.<feature>` through `useMirror`, with its copy in `<feature>Copy.ts`. Render it in `app/App.tsx`.
   - A table it needs is a new entry at the end of `main/database/migrations.ts`.
   - `tests/e2e/<feature>/`: a spec that drives it through the window and relaunches to check what it keeps.

   Keep `appearance` (the theme setting) unless the user doesn't want one; it's also the worked example of a feature. Don't add features the request didn't name.
5. Not React, or not Zustand: do that section below.
6. Do each layer's steps.
7. Map what you added in `ARCHITECTURE.md`: a line per feature in each package's tree, and a glossary row for each word the app names.
8. `bun run verify` must pass. It runs typecheck (each package against its own libraries), lint, the rules tests and the build.
9. `bun run test:e2e` must pass. It builds, then launches the app with Playwright. It needs a display; CI uses xvfb.
10. `bun run pack`, then open the app in `release/` once to see it start packaged.
11. `git init && git add -A && git commit -m "Scaffold <name> from the electron recipe"`

## What the template gives you

```
apps/desktop/src/main/   main.ts (entry); app/ (DesktopApp: lifecycle, composition root); window/ (MainWindow,
                         the one place a window is made; AppProtocol, app:// with a CSP); bridge/ (Bridge,
                         StateCell, Feature, Features); database/ (Database in a utility process, migrations,
                         Settings); appearance/ (the theme)
apps/desktop/src/preload/ preload.ts: exposes every contract on window.app, generically
apps/desktop/resources/  icon.png (a placeholder: replace it), mac/entitlements.mac.plist
apps/renderer/src/       main.tsx (waits for every mirror, then draws); app/ (App, appCopy); bridge/ (Mirror,
                         mirrors, useMirror); appearance/ (Appearance, ThemePicker, appearanceCopy); ui/ (tokens/,
                         primitives/ Box Stack Text Heading Column Page, SegmentedControl/ on Base UI, global/)
packages/contracts/src/  contracts.ts (the registry); bridge/ (contract, channels, AppBridge); appearance/
tests/rules/             the conventions as tests: structure/ (boundaries, 1:1 features, nothing dead),
                         electron/ (IPC only in the bridge and preload, window security, no sync I/O in main),
                         idioms/ styling/ unix/
tests/e2e/               appearance/ (through the bridge, kept across a relaunch), security/ (no Node in the
                         page, app:// under a CSP), audits/ (axe, light and dark)
electron.vite.config.ts  three builds, each resolving only the aliases its process may import
electron-builder.yml     macOS, Windows, Linux; fuses; publish (from a storage layer)
.github/workflows/       ci.yml (verify and e2e on each push), release.yml (a v* tag: each platform on its runner)
AGENTS.md                the commands, then typescript-, react- and electron-conventions (per conventions.json)
ARCHITECTURE.md          the map: packages, features, how a change crosses, glossary, tests
README.md                developing, signing (macOS step by step, Windows, Linux), releasing
```

## Other frameworks

There's a renderer template for React only. With any other framework, tell the user so before scaffolding: the agent builds the renderer from the user's direction and its own knowledge of the framework, and the user decides how it's built. What follows is guidance from building it, not a template.

Convert the renderer after step 2, then run steps 8 and 9 to prove it. Main, the preload, the contracts and the bridge don't change: they know nothing about the views.

**What to change:**

| Part | Vue | Svelte |
|---|---|---|
| Renderer plugin in `electron.vite.config.ts` | `@vitejs/plugin-vue`, listed before `stylex(...)` | `@sveltejs/vite-plugin-svelte`, listed before `stylex(...)`; add `pageExtensions: ["js", "ts", "svelte"]` to the StyleX plugin's options |
| Entry `main.tsx` | `main.ts`: `createApp(App).mount("#root")` after the mirrors are ready | `main.ts`: `mount(App, { target })` after the mirrors are ready |
| StyleX | `:class="stylex.props(styles.x).className"` | `class={stylex.props(styles.x).className}` |
| Base UI (React only) | Reka UI, wrapped under `ui/` the same way | Bits UI, wrapped under `ui/` the same way |
| `bridge/useMirror.ts` | A composable: a `shallowRef` of `select(store.getState())`, updated by `store.subscribe`, unsubscribed in `onScopeDispose` | A `readable(select(store.getState()), (set) => store.subscribe((state) => set(select(state))))` |
| ESLint | Drop `eslint-plugin-react-hooks`; add `eslint-plugin-vue` | Drop `eslint-plugin-react-hooks`; add `eslint-plugin-svelte` |
| Packages | Swap `react`, `react-dom`, `@base-ui/react` and their types in `apps/renderer/package.json` for `vue` and `reka-ui` | For `svelte` and `bits-ui` |

Found by building it: StyleX compiles inside `.vue` files as they come. In `.svelte` files it compiles only once Svelte has turned them into JavaScript, so its plugin goes after Svelte's: before it, StyleX tries to parse the template and fails.

The rules tests read `.ts` and `.tsx` files. The checks that walk JSX (the composition limits, no hardcoded copy, no `className` or `style`) don't read `.vue` or `.svelte` templates, so in those projects they become judgment calls: say so under the commands in `AGENTS.md`.

**Idioms.** `react-conventions` marks its React-only rules **(React)**. Everything else (package by feature, an entry component per feature composing named parts, the composition limits, DRY, props as the API, `ui/` holding every look, feature styles only placing) applies to any framework as written.

- **DJ's idioms, carried over:** keep every rule. Read each **(React)** rule as its counterpart: Base UI means Reka UI or Bits UI, wrapped under `ui/`; `xstyle` and `PrimitiveProps` become a `xstyle` prop typed with StyleX's `StyleXStyles`, passed last to `stylex.props`. One component per file, named for it.
- **The framework's own:** keep every rule not marked **(React)**, and in `AGENTS.md`, after the conventions, add a section "<Framework> idioms" stating which of the framework's conventions replace the **(React)** ones: for Vue, composables (`useX.ts`) for shared logic and Vue's SFC style guide; for Svelte, runes (`$state`, `$derived`) for component state and Svelte stores for shared state.

Record the choice in `scaffold.json` as `"views": "vue"` (or `"svelte"`) and `"idioms": "dj"` (or `"framework"`), so later skills read it.

## Another state library

Zustand holds two things: each mirror's store (`bridge/Mirror.ts`), and any feature's view-only state. With the user's own library (Jotai, MobX, Redux Toolkit, Pinia for Vue), rewrite `Mirror` to hold main's state in that library's store, keeping its contract: it takes main's state on start and each change after, and the renderer never writes it. Then rewrite `useMirror` to read it, and in `AGENTS.md` replace "a Zustand store in the feature's folder" with the library's equivalent. Main doesn't change.

## Constraints behind the template

These were found by building it. Keep them unless you've re-tested:

- Bun's `Glob` matches nothing for a brace group holding slashes (`{apps/*/src,tests}/**`). The rules tests scan two patterns, and a test fails if they ever read no files, which would pass every rule.
- A sandboxed preload can't be an ES module: the preload builds as CommonJS (`preload.cjs`).
- electron-vite externalizes the root `package.json`'s `dependencies` and bundles everything else, so the app ships with no `node_modules` unless a dependency must stay unbundled (electron-updater, a native module). Put those in the root's `dependencies`, and every other one in the package that imports it.
- Flipping fuses breaks Electron's ad-hoc signature, and Apple silicon kills an unsigned binary: `resetAdHocDarwinSignature: true` re-signs it. A Developer ID signature replaces it.
- With the `EnableNodeCliInspectArguments` fuse off, Playwright can't attach to the packaged app. The e2e suite launches the built `out/` instead, served from `app://` as when packaged.
- Playwright emulates a light colour scheme in the page, so a test reads what main applied (`app.evaluate(({ nativeTheme }) => …)`) rather than `matchMedia`. `evaluate` runs over the DevTools protocol, which bypasses the CSP: the CSP test injects a `<script>` element instead. Axe needs `setLegacyMode(true)`: Electron can't open the extra page it uses.
- electron-builder writes the update feed (`app-update.yml`) only for macOS builds with a dmg or zip target, so `bun run pack` (`--dir`) has none.
- R2's S3 endpoint needs credentials even to read, so electron-updater reads the bucket's public URL (a `generic` entry, first) while electron-builder uploads through the S3 endpoint (an `s3` entry, which the `generic` one doesn't interfere with). electron-builder 27 adds an `r2` provider; it's alpha as of this template.
- `--user-data-dir` moves `app.getPath("userData")`, so each e2e launch gets a fresh database.
- CI verifies on Ubuntu; release jobs only build. The rules tests assume `/` in paths.

To upgrade: bump the versions in a scaffolded project. Once `bun run verify`, `bun run test:e2e` and `bun run pack` pass and the packed app opens, copy them into the template's `package.json` files and each layer's `layer.json`. Versions are pinned.

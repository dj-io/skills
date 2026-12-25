# Architecture

How __APP_NAME__ is put together: what it is for, how the code is laid out, and the words it uses. For the rules every change follows, see [AGENTS.md](AGENTS.md): this file is the map, that one is the law.

## Purpose

TODO(scaffold): what this app is for and who uses it, in a paragraph.

## Structure

Three packages, one per side of the process boundary and one for what crosses it. Each feature has a folder of the same name in all three.

```
apps/desktop/        Main: every file, network call, OS integration and child process.
  src/main/
    main.ts            The entry: starts DesktopApp.
    app/               DesktopApp: the lifecycle and the composition root.
__APP_MODULES__
    window/            MainWindow (the only place a window is made, locked down), AppProtocol (serves the built renderer at app://).
    bridge/            Bridge (answers every contract over IPC), StateCell (a feature's state), Feature and Features (what a feature owes the bridge).
    database/          Database (SQLite in its own utility process), databaseProcess.ts (that process), migrations.ts, Settings.
    appearance/        Appearance: the theme, kept in settings and applied through the OS theme.
  src/preload/         preload.ts: exposes each contract on window.app. Generic: no per-feature code.
  resources/           What packaging reads: icon.png, mac/ (entitlements).
apps/renderer/       Views only: React, StyleX, Base UI.
  src/
    main.tsx           The entry: waits for every mirror, then draws App.
    app/               App: the window's frame, then each feature.
    bridge/            Mirror (a feature's state in main, as a Zustand store), mirrors.ts (one per contract), useMirror.
    appearance/        Appearance (the settings section), ThemePicker, appearanceCopy.ts.
    ui/                The design system. Knows nothing about the app.
      tokens/            StyleX tokens: color, space, radius, typography, layout, media, motion, shadow, layer.
      primitives/        Box (every token-driven style as a prop) and, on it, Stack, Text, Heading, Column; Page.
      SegmentedControl/  One choice of a few, on Base UI's radio group.
      global/            reset.css
packages/contracts/  What crosses the boundary: each feature's state and calls, with their schemas.
  src/
    contracts.ts       Every contract, registered.
    bridge/            contract(), channels, AppBridge (the type of window.app).
    appearance/        appearanceContract.
tests/               rules/ (the AGENTS.md rules, read from the source, by rule: structure/ electron/ idioms/ unix/ styling/), e2e/ (the built app, driven by Playwright: a folder per feature or concern).
```

Imports point one way within each package, and never across: the renderer and main share only `packages/contracts`. ESLint and the rules tests enforce it.

### How a change crosses the boundary

1. The renderer calls `mirrors.<feature>.calls.<call>(input)`.
2. The preload forwards it to main; the bridge parses the input with the contract's schema and calls the feature's method.
3. The feature does the work and sets its `StateCell`.
4. The bridge sends the new state to every window; each `Mirror` takes it, and every view reading it redraws.

## Glossary

One name per idea, so a name says what something is. Add a row when the app names something; when touching code that uses another word for one of these, rename it.

| Term | Means | Not |
| --- | --- | --- |
| main | The Electron main process, and `apps/desktop`. | backend, server |
| renderer | The window's web page, and `apps/renderer`. | frontend, client |
| feature | One thing the app does, with a folder of the same name in main, the renderer and the contracts. | module, domain |
| contract | What a feature's main side and views share: its state's shape and its calls. | API, schema |
| mirror | A feature's state in the renderer, as main last sent it. | cache, store |

## Tests

| Suite | Runs | Checks |
| --- | --- | --- |
| `tests/rules/` | `bun run test:rules`, in a fraction of a second | The AGENTS.md rules, read from the source with the TypeScript compiler. |
| `tests/e2e/` | `bun run test:e2e`: builds, then launches the app with a fresh profile | Each feature works through the bridge and keeps its state across a relaunch; the renderer is sandboxed with no Node; axe finds no violations in light or dark. |

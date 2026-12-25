## Electron conventions

These build on the TypeScript and React conventions above, which govern the renderer as written there. These add the process boundary: what runs where, how a change crosses it, and how the app is locked down and shipped. Every change follows them. When they conflict with convenience, they win.

### Three packages, one boundary

Main does the work and the renderer draws it. Every file, network call, database query, OS integration and child process lives in main. The renderer holds views and the state only views need, and reaches main through the contracts, nothing else.

```
apps/desktop/        Main.
  src/main/
    main.ts            The entry: starts DesktopApp.
    app/               DesktopApp: lifecycle and the composition root. Builds each feature once.
    window/            MainWindow (the only place a window is made), AppProtocol (app://).
    bridge/            Bridge, StateCell, Feature, Features: the generic IPC. No feature code.
    database/          Database (SQLite in a utility process), migrations, Settings.
    <feature>/         One per feature: its entry class, then the classes that own its parts.
  src/preload/         preload.ts: exposes the contracts on window.app. Generic.
  resources/           What packaging reads: icons, entitlements.
apps/renderer/       Views only.
  src/
    main.tsx           The entry: waits for every mirror, then draws App.
    app/               The window's frame.
    bridge/            Mirror, mirrors, useMirror: main's state, mirrored. Generic.
    <feature>/         One per feature: its entry component, then its named parts.
    ui/                The design system.
packages/contracts/  What crosses: each feature's state and calls, with their schemas.
  src/
    contracts.ts       Every contract, registered.
    bridge/            contract(), channels, AppBridge.
    <feature>/         <feature>Contract.ts
```

- **Features are 1:1 across the three packages.** A feature is one thing the app does, and has a folder of the same name in `apps/desktop/src/main/`, `apps/renderer/src/` and `packages/contracts/src/`, so finding it on screen finds its code in every process. Only the machinery folders above (`app`, `bridge`, `database`, `window`, `ui`) have no twin. **(checked)**
- **The renderer imports no Electron, no Node and nothing of main's**, and reads the contracts for their types only (`import type`), so the schemas stay in main. **(checked)**
- **Main imports no UI library** (React, Zustand, Base UI, StyleX) and nothing of the renderer's. **(checked)**
- **The contracts import neither side.** **(checked)**
- Each package imports by its alias (`@desktop/`, `@renderer/`, `@contracts/`), never a relative path. **(checked)**
- Each package has its own `tsconfig.json`, so the renderer type-checks with the DOM and no Node, and main with Node and no DOM.

### Main: a feature is a class that owns its work

- A feature's entry class (`main/appearance/Appearance.ts`) implements its contract (`implements Feature<typeof appearanceContract>`): a `state` and a method per call. It constructs the classes that own each part of the work, each in the feature's folder, a part with parts of its own in a folder of its own. Main fails to compile while a registered contract has no feature.
- `DesktopApp` is the composition root: it builds the database, each feature and the bridge once, and passes each its dependencies through its constructor. Nothing else constructs shared things.
- A feature's state is a `StateCell`, replaced whole with `set`. The feature class is its only writer; the bridge mirrors every value to the renderer.
- Persistent data lives in SQLite through `Database`, which runs in its own utility process. Change the schema by appending to `migrations.ts`; never edit a migration that has shipped. Not `electron-store`, not JSON files.
- Enforce concurrency in the database: unique constraints and `insert … on conflict`, not read-then-write.
- Main's thread never blocks. No synchronous I/O (`readFileSync`, `execSync`) outside the database process. **(checked)** CPU-heavy work runs in a `utilityProcess`. A child process is owned by a class that ends it when the app quits.
- Secrets the app holds (tokens, keys) are kept by main with `safeStorage`, and never sent to the renderer.

### The bridge: contracts, not IPC

- A feature's contract (`packages/contracts/src/<feature>/<feature>Contract.ts`) declares its state and its calls, each with a zod schema, and is registered in `contracts.ts`. Registering it is all it takes: the bridge serves it, the preload exposes it, and the renderer gets its mirror.
- Only `main/bridge/` uses `ipcMain`, only the preload touches `ipcRenderer` and `contextBridge`, and only the renderer's `bridge/` reads `window.app`. Features never write IPC code. **(checked)**
- The bridge parses every call's input with the contract's schema before the feature sees it, and answers only the app's own pages.
- Calls change things; state comes back as the mirror. A call's output is for an answer too large or too momentary to mirror (a page of rows, a search's results), never for the feature's new state.
- When a feature's state shape changes, change its contract's schema: TypeScript then points at every view and method that reads it.

### Renderer: views only

- A view reads a feature's state with `useMirror(mirrors.<feature>, select)` and changes it with `mirrors.<feature>.calls.<call>(input)`. The renderer never writes a mirror. **(React)**
- State only views need (an open panel, a draft, a selection) lives in a Zustand store in the feature's folder (`<feature>Store.ts`), or in a component's own state when one component holds it. Never copy main's state into a local store, and never keep UI state in main.
- The renderer can't reach the disk, the network or the OS. When a view needs one, it's a call on the feature's contract.

### Security

- A window is made only in `MainWindow`, with a sandboxed renderer, context isolation, no Node and web security on. Nothing loosens them. **(checked)**
- The built renderer is served from `app://` under a strict content security policy (`AppProtocol`), never from `file://`. The app's window never loads remote content.
- New windows and navigation are denied. A link opens outside only through `MainWindow`, and only for `https:` and `mailto:`. **(checked)**
- The fuses in `electron-builder.yml` stay off unless a feature needs one, and each entitlement in `resources/mac/` carries a comment saying why it's there.
- Signing material (`.p12`, `.p8`) and passwords never enter the repo, a script, or a log: CI reads them from secrets, a Mac from its keychain.

### Packaging and releases

- `electron-builder.yml` packages the app for macOS (dmg and zip, arm64 and x64), Windows (nsis) and Linux (AppImage and deb). Platform files live in `apps/desktop/resources/`.
- A release is a pushed `v*` tag. `.github/workflows/release.yml` builds each platform on its own runner, and signs where its secrets are set.
- Dependencies are pinned. Electron supports its latest three majors: upgrade at least once a major, and run `bun run test:e2e` and `bun run pack` before merging.

### Before done

- `bun run check` and `bun run test:rules` pass, and `bun run build` passes when config, a contract, or an entry changed (`bun run verify` runs all three). Run `bun run test:e2e` for anything that crosses the bridge, opens a window, or changes how a feature looks.
- A new feature has its folder in all three packages, its contract registered, its entry class passed to the bridge in `DesktopApp`, and its line in `ARCHITECTURE.md`.
- The React conventions' checklist holds for the renderer.
- No drive-by refactors and no "clean up later" left in the change.

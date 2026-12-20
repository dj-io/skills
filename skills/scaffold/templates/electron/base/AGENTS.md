# __APP_NAME__

TODO(scaffold): what this app is for and who uses it, in a paragraph.

An Electron desktop app for macOS, Windows and Linux: Electron 45, electron-vite on Vite 8 (Rolldown and Oxc, no Babel), React 19, TypeScript, Bun, StyleX (Rust compiler), Base UI, Zustand, SQLite (Node's built-in `node:sqlite`), packaged by electron-builder. Created with `/scaffold`: `scaffold.json` records the recipe and layers.

```bash
bun install
bun run dev          # the app, hot: renderer modules swap in place, a preload change reloads the window, a main change restarts the app
bun run check        # tsc for each package + eslint. Run before calling anything done.
bun run test:rules   # the rules below, as tests (fast)
bun run verify       # check, rules tests and a production build
bun run test:e2e     # builds, then drives the app with Playwright: each feature, the sandbox, accessibility
bun run pack         # an unsigned, unpacked app for this machine, in release/
bun run dist         # installers for this machine's platform, signed when the signing secrets are set
```

Use `bun` / `bunx`. Never npm, yarn, or pnpm.

[ARCHITECTURE.md](ARCHITECTURE.md) is the map of this app: what each package and feature holds, and the words it uses. [README.md](README.md) covers signing and releasing. This file is the law. Rules marked **(checked)** fail ESLint or `bun run test:rules`; the rest are judgment calls, and you own them. To assess a file's legibility, run `/legibility <file>`.

__CONVENTIONS__

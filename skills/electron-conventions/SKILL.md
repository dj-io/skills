---
name: electron-conventions
description: DJ's Electron conventions, built on typescript-conventions and react-conventions. Covers the three packages (apps/desktop for main, apps/renderer for views only, packages/contracts for what crosses), features 1:1 across them, main's feature classes and composition root, SQLite in a utility process, the generic bridge (contracts, StateCell, mirrors) instead of hand-written IPC, Zustand for view-only state, the locked-down window and app:// protocol, and packaging, signing and releases with electron-builder. Apply when writing, moving or reviewing code in an Electron project, especially one whose scaffold.json says "recipe": "electron".
---

# Electron conventions

Call the Skill tool with "react-conventions" first (it loads typescript-conventions), then read `rules.md` in this folder in full, before writing code. These rules build on both.

Projects created with `/scaffold` carry all three sets in their `AGENTS.md`, along with ESLint rules and rules tests that enforce the ones marked **(checked)**. Run `bun run check` and `bun run test:rules` after each change rather than checking those rules by eye. Their `ARCHITECTURE.md` maps the project's packages, features and glossary, and their `README.md` covers signing and releases.

When a project's code and these rules disagree, follow the rules for new code. Leave a refactor of the old code to the user's call.

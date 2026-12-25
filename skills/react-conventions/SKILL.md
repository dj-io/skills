---
name: react-conventions
description: DJ's conventions for the views of a React app, built on typescript-conventions and shared by the Next.js and Electron conventions. Covers package by feature (an entry component per feature composing named parts, no components/ or utils/ folders), named components over bare elements, DRY, props as the API, Base UI wrapped under ui/, and StyleX through a ui/ design system that holds every look (feature styles only place). Apply when writing, moving or reviewing React components, or views in another framework that follows these rules.
---

# React conventions

Call the Skill tool with "typescript-conventions" first, then read `rules.md` in this folder in full, before writing code. These rules build on the TypeScript ones, and the framework's conventions (nextjs-conventions, electron-conventions) build on these.

Projects created with `/scaffold` carry all three sets in their `AGENTS.md`, along with ESLint rules and rules tests that enforce the ones marked **(checked)**. Run `bun run check` and `bun run test:rules` after each change rather than checking those rules by eye.

When a project's code and these rules disagree, follow the rules for new code. Leave a refactor of the old code to the user's call.

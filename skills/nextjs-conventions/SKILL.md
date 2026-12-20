---
name: nextjs-conventions
description: DJ's Next.js code conventions, built on typescript-conventions and react-conventions. Covers where each module lives in a Next.js app (app/ routes only, a module per surface, site/ for the frame, ui/ for the design system), route files that hand off in one statement, Server Components by default, platform features, StyleX under Turbopack, and Motion. Apply when writing, moving or reviewing code in a Next.js project, especially one whose scaffold.json says "recipe": "nextjs".
---

# Next.js conventions

Call the Skill tool with "react-conventions" first (it loads typescript-conventions), then read `rules.md` in this folder in full, before writing code. These rules build on both.

Projects created with `/scaffold` carry all three sets in their `AGENTS.md`, along with ESLint rules and rules tests that enforce the ones marked **(checked)**. Run `bun run check` and `bun run test:rules` after each change rather than checking those rules by eye. Their `ARCHITECTURE.md` maps the project's own tree and glossary.

When a project's code and these rules disagree, follow the rules for new code. Leave a refactor of the old code to the user's call.

---
name: typescript-conventions
description: DJ's TypeScript code conventions. Covers one export and one unit per file, named exactly for it; no barrels; file order (a plain function first with its helpers below in stepdown order, a component, hook, class or data object last with its helpers above); classes that own their state and helpers; logic that names its steps; one config object for tunables; JSDoc on everything a caller sees; and tests that enforce rules or cover regressions. Apply when writing, moving or reviewing TypeScript code.
---

# TypeScript conventions

Read `rules.md` in this folder in full before writing code.

Projects created with `/scaffold` carry the same rules in their `AGENTS.md`, along with rules tests that enforce the ones marked **(checked)**. Run `bun run test:rules` after each change rather than checking those rules by eye. To assess the legibility (DX) of existing code against these rules, the user can run `/legibility`.

When a project's code and these rules disagree, follow the rules for new code. Leave a refactor of the old code to the user's call.

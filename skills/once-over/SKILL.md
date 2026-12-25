---
name: once-over
description: A once-over of recent changes before they land. Finds dead code and assets left behind, regression tests that should exist, rule violations the lint or guard tests miss, modules that break package by feature or the Unix philosophy, raw elements and inline styles where a named component belongs, looks defined outside the design system, and code that is centralized in the wrong place or doesn't follow the API the rest of the app uses.
disable-model-invocation: true
argument-hint: "[base branch, commit range or path]"
---

# Once-over

Review a set of changes the way their author should before calling them done. Five checks, each with evidence at a line, then fixes on the user's yes.

## 0. Scope and standard

- **The changes.** By default, everything on this branch since it left the main branch, plus uncommitted work: `git diff $(git merge-base HEAD <main>)` and `git status`. If the user gives a range, a branch or a path, use that. Read every changed file in full, not only its diff.
- **The standard.** Call the Skill tool with the conventions for the code: "nextjs-conventions", "electron-conventions", "react-conventions", "typescript-conventions", "fastapi-conventions" or "python-conventions". If the repo has its own `AGENTS.md`, `CLAUDE.md` or rules files, read them too. Where they disagree, the repo's own rules win.
- **The checks.** Run the project's lint, type check and tests (`bun run verify`, `bun run test:rules`, `make verify`, or whatever its scripts define). Their failures are findings, and they tell you what is already enforced.

## 1. Dead code and dead assets

Look for what the changes left behind:

- exports, files, components and functions that nothing imports anymore
- images, fixtures, screenshots, recordings and sample data that nothing references, especially ones added while debugging or testing
- dependencies in the manifest that no file uses
- flags, branches or config for a path the changes removed

Use the project's tools if it has them (knip, ts-prune, `ruff` F401, vulture). Otherwise search for each candidate by file name, export name and import path across the repo, including config, docs, tests and public folders. A finding states what you searched and that nothing matched. Something loaded by a computed path (a glob, a manifest, a CMS) is not dead. Say so when you can't rule that out.

## 2. Regression tests that should exist

If the project has no test setup, skip this section and say so in the Checks line.

Propose a test only when it **should** exist, not when it could. One should exist when:

- the changes fix a bug, and nothing would catch it coming back
- other code, URLs or users rely on the behaviour: routes and slugs, generated output, parsing, ordering, a public API's shape
- the types and lint can't see the failure, such as content that renders nothing, an ordering, or a file that must exist

Don't propose a test for code that types or lint already pin down, for trivial pass-throughs, or as a snapshot of whole output. For each one, give the path the conventions use, the behaviour it pins, and the change that would make it fail.

## 3. Rule violations, and whether the checks catch them

Read each changed file against the standard. For every violation:

1. **Is it already a lint rule or guard?** If so, why didn't it fail? A gap in the rule, a file pattern it skips, a suppression. Fix the rule, and add the violation as a sample to its rule test so the test shows the rule catching it.
2. **Could a tool check it?** If yes, propose a lint rule or guard test, with a rule test whose sample is this violation. Confirm the new test fails on the violating code and passes once it's fixed.
3. **Judgment only?** Report it, citing the rule.

A route file that exports helpers beside what the framework reads, breaking one export per file, is the typical case: the rule exists, but the route files' exception is too broad.

## 4. Package by feature and the Unix philosophy

Each module does one job well, and each feature is a folder with a clear through-line from its entry:

- **UI to code, one to one.** For each thing the changes put on screen, can a developer go from what they see to the file to change by name alone? Flag folders grouped by kind (`samples/`, `helpers/`, `utils/`, `data/`) whose owner you can't tell, and code that serves one feature but sits outside it.
- **Entry first.** Each feature or component with parts has one entry that reads as a list of named children or named steps.
- **One job per unit.** Flag files that hold many functions doing different jobs. Each becomes a folder of single-job modules, a class that owns the steps, or moves into the feature it serves.
- **One-way imports.** Features don't import each other. Shared code flows down to primitives or core.
- **Named over raw.** Flag raw elements and inline styles (`style={{}}`, ad hoc class strings) where a named component or primitive should carry the meaning. A developer should find the thing on screen by its component name.
- **Looks live in the design system.** Flag a look (colour, background, border, radius, shadow, type, padding) defined in feature code instead of in `ui/` or the project's design system, and a style or run of elements written a second time instead of becoming a named part or a variant prop. Feature code only places what it composes.

For Python, read "component" as class and "entry" as the feature's router or entry class.

## 5. Centralization and API design

- **Sensible centralization.** Code two or more features need should live once, in the shared layer. Code only one feature uses shouldn't be in the shared layer yet. Flag both directions, with the callers you found.
- **The app's own API.** New modules should compose the way the rest of the app does: the same prop and parameter shapes, naming, data flow, error handling and primitives. Flag a new pattern where an existing one fits, and say which one.
- **Shared code that leaks a feature.** A primitive or core module that knows about one feature's data or copy should be given what it needs instead.

## Report

```
## Once-over: <scope>
Checks: <commands run and their results>

### 1. Dead code and assets
<n>. <path or export>: <what you searched, nothing found>. Fix: delete.

### 2. Regression tests
<n>. <test path>: pins <behaviour>; fails if <change>.

### 3. Rule violations
<n>. <file:line> breaks <rule>. Caught by checks: <yes / no, and why>. Fix: <code fix>, plus <rule change and rule test sample>.

### 4. Structure
<n>. <file or folder>: <what blurs it>. Fix: <the move, split or rename, with the new paths>.

### 5. Centralization and API
<n>. <file:line>: <what>. Fix: <where it should live, or which existing API to use>.
```

Leave out sections with no findings, and say they were clean in the Checks line. Number findings straight through, so the user can pick them by number.

End by asking which to apply. Apply only those, in order: deletions, moves and renames, code fixes, then new rules and tests. Rerun the project's checks, and confirm each new rule test fails without its fix. Don't commit unless asked.

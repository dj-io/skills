---
name: dx-review
description: Scores every logic file in a folder or repo from 0 to 1 on five developer experience (DX) dimensions (correctness, design, readability, scalability, onboardability), judging the code with its comments stripped, and proposes fixes that change code, never comments.
disable-model-invocation: true
argument-hint: "[folder or files]"
---

# DX review

A scored sweep of a codebase's logic: the modules that compute or decide, such as parsers, formatters, selectors, services and hooks. Each file gets a score from 0 to 1 on five dimensions, and each deduction points at a line.

**Code only.** Comments, JSDoc and docstrings are taken out before scoring. A file earns its score from its names, types, shape and tests. It is never rewarded for a comment that explains it, nor marked down for lacking one. For the same reason, no proposed fix adds or edits a comment.

Report first. Change code only when the user picks fixes from the report.

## 1. Load the standard

Call the Skill tool with the conventions for the code's language: "nextjs-conventions" (Next.js), "electron-conventions" (Electron), "react-conventions" (other React), "typescript-conventions" (other TypeScript), "fastapi-conventions" (FastAPI) or "python-conventions" (other Python). If the repo has none of these, judge by the conventions its own code and lint config already follow. A finding that breaks a rule cites it.

## 2. Pick the files

Take the files or folder given, else the source root (`src/`, `app/`, `lib/` or the package folder). List tracked files with `git ls-files`, then keep the logic files:

- **Keep:** modules whose export computes or decides: functions, classes with behaviour, hooks, reducers, parsers, services.
- **Skip:** tests, generated code, type declarations (`*.d.ts`), config files, migrations, design tokens, modules that only declare (types, settings, tables, schemas), components that only render, and route or entry files that only wire.

Say how many files you kept and what you skipped by kind, in one line each.

## 3. Strip the comments

From the project root:

```bash
node <this skill's folder>/bin/strip-comments.mjs --out <temp dir> <file>...
```

Every line keeps its number, so a finding in a copy is the same line in the original. Tool directives (`@ts-expect-error`, `eslint-disable`, `# noqa`, `# type: ignore`) stay, because they are part of what the code does. TypeScript needs the project's `typescript` package installed. Python needs `python3`. If the script can't run, say so in the report and judge the originals as if their comments were blank.

Score from the stripped copies only. Open an original only after every file has a score, and only to place fixes.

## 4. Score

Read `references/rubric.md` and apply it to each file. In short:

| Dimension | Question |
|---|---|
| Correctness | Does it give the right result for every input it accepts? |
| Design | Does each unit have one job, with effects at the edges and dependencies passed in? |
| Readability | Can you follow what it does, and in what steps, from names, types and order? |
| Scalability | Does it hold up as the data grows, and as the cases it handles grow? |
| Onboardability | Could a developer new to it make a correct change with no one to ask? |

Each dimension starts at 1.0 and loses points per finding, by the rubric's severities. Every deduction is a finding with a line. A correctness finding names the input that breaks it.

Run the project's tests and checks for the files in scope if they exist (`bun run test:rules`, `bun run check`, `make verify`, `pytest`). A failing test is a correctness finding, and a lint failure a design finding.

Past 12 files, split them by folder across subagents. Give each the stripped folder, the absolute path of `references/rubric.md`, the conventions skill to load, and this report shape, then merge their tables. The rubric's fixed deductions keep their scores comparable.

## 5. Propose fixes

For each finding, propose the smallest code change that clears it: a name, a type, a split, a parameter instead of a global, a table instead of a branch, a test that pins the behaviour. A fix never adds, edits or relies on a comment, JSDoc or docstring. If the only fix you can think of is a comment, the fix is a name or a type that says the same thing.

## 6. Report

```
## DX review: <target>
<n> files scored. Skipped: <kinds and counts>.

| File | Correctness | Design | Readability | Scalability | Onboardability | Overall |
|---|---|---|---|---|---|---|
| path | 0.6 | 0.8 | ... | ... | ... | 0.72 |

### <path> (<overall>)
1. <Dimension>, <severity> (−0.2) at <file:line>: <what's wrong; for correctness, the input that breaks it>
   Fix: <the code change>

## Across the repo
- <a finding in three or more files>: encode it as <a lint rule, guard test or conventions line>
```

- Overall is the mean of the five scores, to two decimals. Sort the table lowest overall first.
- List findings for each file below 1.0, most costly first. A file at 1.0 on every dimension gets only its table row.
- End by asking which fixes to apply, by number. Apply only those, then rerun the project's checks.
- For a file whose readability or onboardability is below 0.5, offer `/legibility <file>` for a full redesign. For design findings about control flow or a decision made twice, offer `/escalate-design`. For correctness findings about concurrency, retries or idempotency, offer `/staff-assessment`.

Delete the temp folder of stripped copies when the report is done.

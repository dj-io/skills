# dj-skills

DJ's opinionated skills for Claude Code, Cursor and other agents, in the spirit of gstack and pstack. Recipes hold the defaults, scripts and templates handle the steps that should come out the same every time, and lint rules enforce the conventions that tools can check.

## Skills

With the Claude Code plugin, each skill is also reachable as `/dj-skills:<name>`, for when another skill or a built-in command has the same name.

| Skill | What it does |
|---|---|
| `/scaffold` | Starts a project from a recipe, with conventions, lint rules, rules tests and (for `nextjs` and `electron`) an e2e suite wired in. Runs only when typed. |
| `/legibility` | A developer experience (DX) assessment. It checks whether a developer can tell what a module does, and its main steps, from its exports and names alone, gives each file a verdict (Legible, Partly legible, Opaque), and proposes design patterns to fix it. Reports first and changes code only on request. Runs only when typed. |
| `/staff-assessment` | Staff-level review against the "other devs will laugh at me" test: how a component works, which gates it fails (concurrency, idempotency, boundaries, control flow, async, errors, dependencies, ownership, scale), and the ranked fixes. Runs only when typed. |
| `/escalate-design` | Exactly three designs for the same job, each better than the last, ending at a staff architect merge: one branch at a typed boundary, then maps and methods. Design only, until you say implement. Runs only when typed. |
| `/dx-review` | Scores every logic file from 0 to 1 on correctness, design, readability, scalability and onboardability. Comments are stripped before scoring, so code earns its score from names, types, shape and tests, and no proposed fix is a comment. Runs only when typed. |
| `/once-over` | Reviews a branch's changes before they land: dead code and assets, regression tests that should exist, rule violations the checks miss (and the lint rule that would catch them), package by feature and the Unix philosophy, named components over raw elements and inline styles, looks kept in the design system, and centralization and API fit. Runs only when typed. |
| `/explain` | Answers "how does this work" and "why is it built this way" with an interactive explainer, like pairing at a whiteboard: one self-contained HTML page that steps through the real code (the code on one side; each stage's name, file and what it does on the other; a clickable stage bar; autoplay; the decisions and tradeoffs where they were made), saved under `~/Developer/explainers/<repo>/` and opened in the browser, with a short answer in the terminal. 2 or 3 ideas, in plain words, for a viewer with no context. The agent reaches for it on such questions; one-line questions get a one-line answer. |
| `typescript-conventions` | The TypeScript rules, drawn from www (the JAC site): one export and one unit per file, the stepdown order, classes that own their helpers, JSDoc on everything a caller sees. The agent applies them when writing TypeScript. |
| `react-conventions` | The rules for React views, built on the TypeScript ones and drawn from www: package by feature, named components all the way down, DRY, props as the API, Base UI under `ui/`, and StyleX through a `ui/` design system that holds every look. Shared by the Next.js and Electron rules. |
| `nextjs-conventions` | The Next.js rules, built on the React ones: where each module lives, routes that hand off, Server Components, StyleX under Turbopack, Motion. The agent applies them in Next.js projects. |
| `electron-conventions` | The Electron rules, built on the React ones: main, renderer and contracts as three packages with features 1:1 across them, main's feature classes, SQLite in a utility process, a generic bridge instead of hand-written IPC, a locked-down window, and packaging, signing and releases. The agent applies them in Electron projects. |
| `python-conventions` | The Python rules, drawn from grit-sdk: classes own behaviour, one public class per module, one guarding `if` per function, parse at the edge. The agent applies them when writing Python. |
| `fastapi-conventions` | The FastAPI rules, built on the Python ones and drawn from grit-agents. The agent applies them in FastAPI projects. |

### Recipes

- `nextjs`: Next.js 16 App Router on Turbopack with Bun, StyleX (SWC), Motion, and Playwright for e2e, accessibility, Lighthouse and screenshots. Optional layers: `docs` (Markdown docs with ⌘K search, code tabs, `.md` pages and `llms.txt`) and `auth` (iron-session + OAuth with PKCE).
- `electron`: Electron 45 desktop apps for macOS, Windows and Linux: electron-vite on Vite 8 (hot reload for main, preload and renderer), Bun workspaces (main, renderer, contracts), React, StyleX, Base UI, Zustand, SQLite (`node:sqlite`), electron-builder with signing and notarization, and Playwright for e2e. It asks about the view framework (React, Vue or Svelte), state, and release storage: `r2` or `s3` (each with `updates`, electron-updater), or none.
- `fastapi`: FastAPI on Python 3.13 with uv, Postgres (async SQLAlchemy + Alembic) and Docker Compose. It asks about three optional layers: `graphql` (Strawberry), `auth` (WorkOS) and `billing` (Stripe, needs `auth`).

## Requirements

- Claude Code or Cursor
- Node.js 22.13 or later. The scaffold script runs on Node, and iron-session 9 requires 22.13
- git
- For `nextjs`: Bun 1.2 or later (tested on 1.2.4), and Google Chrome for the e2e and screenshot tests
- For `electron`: Bun 1.2 or later (tested on 1.2.4). Electron downloads its own binary. A display for the e2e tests (CI uses xvfb), and macOS to build and sign the macOS app
- For `fastapi`: uv (tested on 0.12) and Docker with Compose v2.24 or later

## Install

### Claude Code

```
/plugin marketplace add dj-io/skills
/plugin install dj-skills@dj-io
```

To pick up a new version, run `/plugin marketplace update dj-io`.

### Cursor and other agents

[skills.sh](https://skills.sh) copies the skills into your project as editable files, for Cursor, Codex, OpenCode, Windsurf and others:

```bash
npx skills@latest add dj-io/skills -a cursor
```

Omit `-a` to pick the agent. Install `scaffold` together with the conventions skills (`typescript-conventions`, `react-conventions`, `nextjs-conventions`, `electron-conventions`, `python-conventions`, `fastapi-conventions`): it copies their rules into each new project. Update with `npx skills@latest update`. Use one install route per agent, or you get every skill twice.

Cursor can also load the skills as a plugin:

- **Local:** clone into Cursor's local plugins folder, then run **Developer: Reload Window**. dj-skills then shows up under Customize.

  ```bash
  git clone https://github.com/dj-io/skills.git ~/.cursor/plugins/local/dj-skills
  ```

  Update with `git -C ~/.cursor/plugins/local/dj-skills pull`.
- **Team (Teams/Enterprise):** go to Dashboard → Plugins & MCPs → Add Marketplace → Import from Repo, and enter `https://github.com/dj-io/skills`.
- **Public:** submit the repo at [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish). Cursor reviews every plugin and requires it to be open source.

Both tools read the same `skills/` folder. Each has its own manifest (`.claude-plugin/plugin.json` and `.cursor-plugin/plugin.json`). Keep their `version` fields in sync.

## Layout

```
.claude-plugin/        plugin.json, marketplace.json (Claude Code)
.cursor-plugin/        plugin.json (Cursor)
skills/scaffold/
  SKILL.md             entry point: read request → ask at real forks → recipe → verify → present
  recipes/<recipe>.md  stack, questions, layer table, steps, known constraints
  layers/              one file per optional layer
  templates/<recipe>/  base/, one folder per layer, `a+b` folders applied when both layers are
                       chosen, and conventions.json listing which conventions go into AGENTS.md
  bin/scaffold.mjs     copies templates and layers, fills slots and names, writes AGENTS.md
                       and scaffold.json (its header documents layer.json and slots)
skills/typescript-conventions/   TypeScript rules, including file order and logic files (from www)
skills/react-conventions/        React view rules, built on the TypeScript ones (from www)
skills/nextjs-conventions/       Next.js rules, built on the React ones (from www)
skills/electron-conventions/     Electron rules, built on the React ones
skills/python-conventions/       Python rules (from grit-sdk)
skills/fastapi-conventions/      FastAPI rules, built on the Python ones (from grit-agents)
                                 Each recipe's rules are copied into the scaffolded project's
                                 AGENTS.md; its CLAUDE.md is one line, @AGENTS.md
skills/staff-assessment/  how it works → laugh-test gates → ranked critical changes
skills/escalate-design/   three options, each deleting more accidental control flow than the last
skills/dx-review/
  SKILL.md             scored sweep: pick logic files → strip comments → score five dimensions → fixes that change code
  references/rubric.md  what each dimension checks, and fixed deductions per severity
  bin/strip-comments.mjs, bin/strip_comments.py  copies with comments blanked and line numbers kept
skills/once-over/        dead code and assets → regression tests → rule gaps → structure → centralization
skills/explain/
  SKILL.md             read the real code → 2 or 3 ideas → stages → build and open → short answer in the terminal
  references/format.md  the stage list the page is built from
  assets/stepper.html  the page: code, stage panel, stage bar, autoplay, decisions; inline CSS and JS
  bin/explain.mjs      reads each stage's code from the repo, stamps the commit, writes and opens the page
skills/legibility/
  SKILL.md             DX assessment: map the target → state its job from the surface → find what blurs it → verdict and report
  references/patterns.md  the patterns a finding can point to, each with its signal and when to skip it
```

## Personal defaults

`~/.claude/rules/dj-skills.md` (Claude Code) or `~/.cursor/rules/dj-skills.mdc` (Cursor) holds one `key: value` per line and overrides a recipe default with the same key. Delete a line to go back to the default.

## Adding a recipe

1. Add `skills/scaffold/templates/<recipe>/base/` (and any layer folders), then `recipes/<recipe>.md`. Where layers need to add lines to a shared file, put a slot marker (`__SLOT_NAME__` alone on a line) in the base file and fill it from each layer's `layer.json`.
2. Add `skills/<recipe>-conventions/rules.md` if the recipe has its own conventions, and list the conventions skills it uses, in order, in `templates/<recipe>/conventions.json`.
3. Scaffold a test project and get its verify command passing before committing.

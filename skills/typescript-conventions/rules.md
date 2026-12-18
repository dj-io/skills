## TypeScript conventions

Two principles sit under every rule here. The **Unix philosophy**: each unit does one thing, and larger behaviour comes from composing small units. The **single-responsibility principle**, applied per file: a file has one reason to change.

Rules marked **(checked)** fail a lint rule or a rules test in projects created with `/scaffold`.

### Files: one thing each

- One export per file: a component, a hook, a function, a class, or one data object, named for the file. Types that describe that one thing may be exported beside it. Framework files are the exception: they export what the framework reads. **(checked)**
- One unit per file: at most one component or class, exported or not. A second component in a file, however small (a row, a cell), is its own file. Its other functions are that unit's helpers. **(checked)**
- No barrels. Import from the file that defines the name. So no `index` modules, no `export … from` (types included), no export lists (`export { a, b }`), and nothing imported exported again under another name (`export const x = imported`). A name is exported once, where it is defined. **(checked)**
- A file is named exactly as its export: PascalCase for a component or class (`MotionProvider.tsx`, `StageRunner.ts`), camelCase for everything else (`useTicker.ts`, `pricing.ts`). A factory `createX` or `attachX` lives in `x.ts`, an UPPER_SNAKE constant in its camelCase name (`HERO_BALL_INDEX` in `heroBallIndex.ts`), a file of one type under the type's name (`Vec3.ts`). **(checked)**
- A folder named for the component it holds is PascalCase (`Hero/Hero.tsx`); every other folder is camelCase (`floorScene/`, `hostedTools/`). No kebab-case or snake_case anywhere. **(checked)**
- No module passes 300 lines; one that does has taken on a second concern. **(checked)**
- A file that grows a second responsibility gets split, not sectioned with comments. No divider comments. **(checked)**

### Where code goes

- A file is something other modules import. A helper that serves only one module lives in it, unexported, as its own named function or hook. A helper moves to its own file once a second module needs it, or when it is a concept the code names: a model, a kit operation, a seam, copy. No sidecar files for one caller.
- File order follows what the file exports. **(checked)**
  - A plain function opens the file, after its imports, types and constants, and each helper sits below the first function that calls it, so the file reads top-down from what it does to how (the **stepdown rule**; function declarations hoist).
  - A component, hook, class or data object comes last, its helpers above it, so the file reads up to what it builds.
- Reach for a class when state and the operations on it belong together (a clock and the moves it schedules, a drag, a stage); keep pure transforms as plain functions. State lives in named fields with named transitions (`press`, `drag`, `letGo`), never in `let`s shared across nested closures, and never in functions that return functions that return functions.
- A class carries its own helpers: a function only the class in its module uses is a `private static` method (or a private method, if it reads the instance's state), not a module-level function beside it. **(checked)**

### Logic reads top-down

- An entry point or a function that does a job names its steps first (`chooseDrops`, then `floorDropSource`; sample, place vertices, join quads) and leaves how each is done to the module that does it. A job with steps is a pipeline of modules in its own folder; rules a result must keep are a named list (`landingRules`), not early returns buried in the work.
- Tunables live in one config object per job, each named and documented with its unit: no unnamed numbers in logic.
- Data carries its own context: a fall knows its release time and frame rate (`fall.poseAt(time)`), rather than every caller looking up `RELEASE[index]`. "None" is `undefined`, not -1.
- No function body passes 50 lines; one that does is doing several things, so name them. Artwork (an icon's drawing) is exempt. **(checked)**
- Small, named, single-purpose modules over flexible multi-mode ones. Delete code rather than add a flag to it.

### Names

- Names say what a thing is: nouns for data and components, verbs for functions (`scatterStickers`, `cssToRgb`), no abbreviations (`pct`, `s`, `m`), and never a word the code already uses for something else. The project's glossary (in `ARCHITECTURE.md`) lists the words taken.

### Comments

- Comments explain something bespoke: a why, a unit, a trick. A comment that restates the code, or says what anyone who knows the domain already knows ("quaternion helpers"), is deleted.
- Every comment sits directly on the code it explains: no file headers, nothing floating above a blank line. Module-level comments are JSDoc (`/** */`). **(checked)**
- Everything a caller sees has a JSDoc: every export, and every public field, method and constructor that takes arguments on an exported class, `dispose()` included (say what it frees). What a module is for goes in the JSDoc on its export, so it shows where the name is used; a function used away from its definition says what it is for and, with `@param`, what any parameter means whose name and type don't say it (units, ranges, what an index points into). **(checked)**
- No dev output: no `console` calls or diagnostic strings left in source, scripts or tests. A script that fails throws; one that succeeds is quiet. **(checked)**

### Tests

- Tests do two jobs only: enforce these rules, and cover regressions.
- Rules tests read the real source with the TypeScript compiler and live in `tests/rules/`, grouped by rule (`structure/`, `idioms/`, `unix/`, `styling/`), with the readers they share at its root. A rule a tool can check gets a test there, not just a line here.
- Regression and end-to-end tests live under `tests/`, a folder per surface or concern, so where a test lives says what it guards.

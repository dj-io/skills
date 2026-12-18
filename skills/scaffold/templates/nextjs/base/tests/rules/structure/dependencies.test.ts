import { expect, test } from "bun:test";

import { moduleImports } from "../moduleImports";
import { sourceFiles } from "../sourceFiles";
import { topModule } from "../topModule";

const imports = sourceFiles.map((file) => ({ file, imports: moduleImports(file) }));

test("ui/ imports nothing from the site: data comes in as props", () => {
  const offenders = imports
    .filter(({ file }) => topModule(file.path) === "ui")
    .flatMap(({ file, imports }) => imports.filter(({ specifier }) => specifier.startsWith("@/") && !specifier.startsWith("@/ui/")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("feature modules never import routes", () => {
  const offenders = imports
    .filter(({ file }) => !["app", undefined].includes(topModule(file.path)))
    .flatMap(({ file, imports }) => imports.filter(({ specifier }) => specifier.startsWith("@/app/")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("src/ imports by the @/ alias only, so a module's place in the tree shows in every import", () => {
  const offenders = imports
    .filter(({ file }) => file.path.startsWith("src/"))
    .flatMap(({ file, imports }) => imports.filter(({ specifier }) => specifier.startsWith(".")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("a feature module may read another's model, never its components: only ui/'s are shared", () => {
  const offenders = imports
    .filter(({ file }) => !["app", "ui", undefined].includes(topModule(file.path)))
    .flatMap(({ file, imports }) =>
      imports
        .filter(({ resolved }) => resolved?.endsWith(".tsx") && !["ui", topModule(file.path)].includes(topModule(resolved)))
        .map(({ specifier }) => `${file.path} -> ${specifier}`),
    );
  expect(offenders).toEqual([]);
});

test("every module is reachable from a route, a script or a test: nothing is dead", () => {
  const entries = sourceFiles
    .map(({ path }) => path)
    .filter((path) => path.startsWith("src/app/") || /^scripts\/[^/]+\.ts$/.test(path) || /\.(spec|test)\.ts$/.test(path) || path.endsWith(".stylex.ts"));
  const byPath = new Map(imports.map(({ file, imports }) => [file.path, imports]));
  const seen = new Set(entries);
  const queue = [...entries];
  while (queue.length)
    for (const { resolved } of byPath.get(queue.pop()!) ?? [])
      if (resolved && !seen.has(resolved)) {
        seen.add(resolved);
        queue.push(resolved);
      }
  expect(sourceFiles.map(({ path }) => path).filter((path) => !seen.has(path))).toEqual([]);
});

import { expect, test } from "bun:test";

import { codeOf, type Side } from "../codeOf";
import { moduleImports } from "../moduleImports";
import { sourceFiles } from "../sourceFiles";

const imports = sourceFiles.map((file) => ({ file, code: codeOf(file.path), imports: moduleImports(file) }));

/** Node's built-in modules: `node:fs`, or the bare `fs`. */
const isNodeModule = (specifier: string) => specifier.startsWith("node:") || ["fs", "path", "os", "child_process", "net", "http", "https", "crypto", "stream", "url", "worker_threads"].includes(specifier.split("/")[0]);
const isElectron = (specifier: string) => specifier === "electron" || specifier.startsWith("electron/");
/** Libraries that draw: the renderer's alone. */
const isUiLibrary = (specifier: string) => /^(react|react-dom|zustand|@base-ui|@stylexjs)(\/|$)/.test(specifier);

/** What each side may not import, and why. */
const forbidden: Record<Side, (specifier: string) => boolean> = {
  renderer: (specifier) => isElectron(specifier) || isNodeModule(specifier) || specifier.startsWith("@desktop/"),
  desktop: (specifier) => isUiLibrary(specifier) || specifier.startsWith("@renderer/"),
  contracts: (specifier) => isElectron(specifier) || isNodeModule(specifier) || isUiLibrary(specifier) || specifier.startsWith("@desktop/") || specifier.startsWith("@renderer/"),
};

test("each package imports only what its process may: the renderer no Electron, Node or main code; main no UI library or renderer code; the contracts neither side's", () => {
  const offenders = imports.flatMap(({ file, code, imports }) => (code ? imports.filter(({ specifier }) => forbidden[code.side](specifier)).map(({ specifier }) => `${file.path} -> ${specifier}`) : []));
  expect(offenders).toEqual([]);
});

test("the renderer reads the contracts for their types only, so their schemas and zod stay out of its bundle", () => {
  const offenders = imports
    .filter(({ code }) => code?.side === "renderer")
    .flatMap(({ file, imports }) => imports.filter(({ specifier, typeOnly }) => specifier.startsWith("@contracts/") && !typeOnly).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("the preload imports Electron and the contracts, nothing of main's", () => {
  const offenders = imports
    .filter(({ code }) => code?.side === "desktop" && code.inner.startsWith("preload/"))
    .flatMap(({ file, imports }) => imports.filter(({ specifier }) => !isElectron(specifier) && !specifier.startsWith("@contracts/")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("code imports by alias, never by a relative path, so a module's package and place show in every import", () => {
  const offenders = imports.filter(({ code }) => code).flatMap(({ file, imports }) => imports.filter(({ specifier }) => specifier.startsWith(".")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

test("ui/ imports nothing of the app's: data comes in as props", () => {
  const offenders = imports
    .filter(({ code }) => code?.side === "renderer" && code.inner.startsWith("ui/"))
    .flatMap(({ file, imports }) => imports.filter(({ specifier }) => (specifier.startsWith("@renderer/") && !specifier.startsWith("@renderer/ui/")) || specifier.startsWith("@contracts/")).map(({ specifier }) => `${file.path} -> ${specifier}`));
  expect(offenders).toEqual([]);
});

/** The top folder of a renderer file: `app`, `ui`, `bridge`, or a feature such as `appearance`. Undefined for the entry, which sits in no folder. */
function rendererModule(path: string): string | undefined {
  const code = codeOf(path);
  return code?.side === "renderer" && code.inner.includes("/") ? code.inner.split("/")[0] : undefined;
}

test("a renderer feature may read another's model, never its components: only ui/'s are shared", () => {
  const offenders = imports
    .filter(({ file }) => !["app", "ui", undefined].includes(rendererModule(file.path)))
    .flatMap(({ file, imports }) =>
      imports
        .filter(({ resolved }) => resolved?.endsWith(".tsx") && !["ui", rendererModule(file.path)].includes(rendererModule(resolved)))
        .map(({ specifier }) => `${file.path} -> ${specifier}`),
    );
  expect(offenders).toEqual([]);
});

/** The files each process starts from. */
const entries = ["apps/desktop/src/main/main.ts", "apps/desktop/src/main/database/databaseProcess.ts", "apps/desktop/src/preload/preload.ts", "apps/renderer/src/main.tsx"];

test("every module is reachable from an entry or a test: nothing is dead", () => {
  const starts = sourceFiles.map(({ path }) => path).filter((path) => entries.includes(path) || /\.(spec|test)\.ts$/.test(path) || path.endsWith(".stylex.ts"));
  const byPath = new Map(imports.map(({ file, imports }) => [file.path, imports]));
  const seen = new Set(starts);
  const queue = [...starts];
  while (queue.length)
    for (const { resolved } of byPath.get(queue.pop()!) ?? [])
      if (resolved && !seen.has(resolved)) {
        seen.add(resolved);
        queue.push(resolved);
      }
  expect(sourceFiles.map(({ path }) => path).filter((path) => !seen.has(path))).toEqual([]);
});

import { readFileSync } from "node:fs";
import { Glob } from "bun";
import ts from "typescript";

/** A source file the rules read: its path from the repo root, its text, and its syntax tree. */
export type SourceFile = { path: string; text: string; ast: ts.SourceFile; client: boolean };

const ROOT = new URL("../../", import.meta.url).pathname;

/** Every TypeScript file in src/, scripts/ and tests/, parsed once. */
export const sourceFiles: ReadonlyArray<SourceFile> = [...new Glob("{src,scripts,tests}/**/*.{ts,tsx}").scanSync(ROOT)]
  .filter((path) => !path.endsWith(".d.ts"))
  .sort()
  .map((path) => {
    const text = readFileSync(ROOT + path, "utf8");
    const kind = path.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    return { path, text, ast: ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true, kind), client: /^["']use client["'];/.test(text) };
  });

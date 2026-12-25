import { expect, test } from "bun:test";
import ts from "typescript";

import { codeOf } from "../codeOf";
import { sourceFiles } from "../sourceFiles";

/** Whether the code (not a comment) names `identifier`, or reads `window.app` when that's what is asked for. */
function names(ast: ts.SourceFile, identifier: string): boolean {
  const visit = (node: ts.Node): boolean =>
    (identifier === "window.app"
      ? ts.isPropertyAccessExpression(node) && node.expression.getText(ast) === "window" && node.name.text === "app"
      : ts.isIdentifier(node) && node.text === identifier) || Boolean(ts.forEachChild(node, visit));
  return visit(ast);
}

/** The code files that name any of `identifiers` outside the place `allowed` says they belong. */
function namedOutside(identifiers: string[], allowed: (side: string, inner: string) => boolean): string[] {
  return sourceFiles.flatMap(({ path, ast }) => {
    const code = codeOf(path);
    return code && !allowed(code.side, code.inner) && identifiers.some((identifier) => names(ast, identifier)) ? [path] : [];
  });
}

test("only the bridge speaks IPC in main: features implement their contract and never touch ipcMain", () => {
  expect(namedOutside(["ipcMain"], (side, inner) => side === "desktop" && inner.startsWith("main/bridge/"))).toEqual([]);
});

test("only the preload touches ipcRenderer and contextBridge, so the page reaches nothing but the contracts' channels", () => {
  expect(namedOutside(["ipcRenderer", "contextBridge"], (side, inner) => side === "desktop" && inner.startsWith("preload/"))).toEqual([]);
});

test("only the renderer's bridge reads window.app: views read mirrors", () => {
  expect(namedOutside(["window.app"], (side, inner) => side === "renderer" && inner.startsWith("bridge/"))).toEqual([]);
});

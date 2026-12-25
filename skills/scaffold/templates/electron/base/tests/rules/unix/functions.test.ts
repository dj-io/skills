import { expect, test } from "bun:test";
import ts from "typescript";

import { codeOf } from "../codeOf";
import { sourceFiles } from "../sourceFiles";

const MAX_LINES = 50;

/** Every function with a block body: declarations, arrows, methods and constructors. */
type Body = ts.FunctionLikeDeclaration & { body: ts.Block };
const hasBlock = (node: ts.Node): node is Body =>
  (ts.isFunctionDeclaration(node) || ts.isArrowFunction(node) || ts.isFunctionExpression(node) || ts.isMethodDeclaration(node) || ts.isConstructorDeclaration(node)) &&
  node.body !== undefined &&
  ts.isBlock(node.body);

test(`no function body runs past ${MAX_LINES} lines: one that does is doing several things, so name them`, () => {
  // Marks in ui/icons/ are artwork: their bodies are drawings, not logic.
  const offenders = sourceFiles
    .filter(({ path }) => !codeOf(path)?.inner.startsWith("ui/icons/"))
    .flatMap(({ path, ast }) => {
      const found: string[] = [];
      const visit = (node: ts.Node) => {
        if (hasBlock(node)) {
          const lines = ast.getLineAndCharacterOfPosition(node.body.getEnd()).line - ast.getLineAndCharacterOfPosition(node.body.getStart()).line - 1;
          if (lines > MAX_LINES) found.push(`${path}:${ast.getLineAndCharacterOfPosition(node.getStart()).line + 1} (${lines} lines)`);
        }
        ts.forEachChild(node, visit);
      };
      visit(ast);
      return found;
    });
  expect(offenders).toEqual([]);
});

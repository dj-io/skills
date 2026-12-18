import { expect, test } from "bun:test";
import ts from "typescript";

import { sourceFiles } from "../sourceFiles";

test("nothing logs: no console calls in src/, scripts/ or tests/", () => {
  const offenders = sourceFiles.flatMap(({ path, ast }) => {
    const found: string[] = [];
    const visit = (node: ts.Node) => {
      if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "console")
        found.push(`${path}:${ast.getLineAndCharacterOfPosition(node.getStart()).line + 1}`);
      ts.forEachChild(node, visit);
    };
    visit(ast);
    return found;
  });
  expect(offenders).toEqual([]);
});

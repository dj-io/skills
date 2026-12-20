import { expect, test } from "bun:test";
import ts from "typescript";

import { sourceFiles } from "../sourceFiles";

/** A module-level function in `ast`, by name: a declaration, or a const bound to an arrow. */
function moduleFunctions(ast: ts.SourceFile): Map<string, ts.Statement> {
  const functions = new Map<string, ts.Statement>();
  for (const statement of ast.statements) {
    if (ts.isFunctionDeclaration(statement) && statement.name) functions.set(statement.name.text, statement);
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name) && declaration.initializer && (ts.isArrowFunction(declaration.initializer) || ts.isFunctionExpression(declaration.initializer)))
          functions.set(declaration.name.text, statement);
  }
  return functions;
}

test("a class carries its own helpers: a function only the class in its module uses is one of its methods", () => {
  const offenders = sourceFiles.flatMap(({ path, ast }) => {
    const classes = ast.statements.filter(ts.isClassDeclaration);
    if (!classes.length) return [];
    return [...moduleFunctions(ast)].flatMap(([name, statement]) => {
      // Where the function is used: inside a class, or anywhere else in the module.
      const users = new Set<string>();
      const visit = (node: ts.Node, owner: string) => {
        if (ts.isIdentifier(node) && node.text === name && !isDeclarationName(node)) users.add(owner);
        ts.forEachChild(node, (child) => visit(child, ts.isClassDeclaration(node) ? "class" : owner));
      };
      ast.statements.filter((other) => other !== statement).forEach((other) => visit(other, "module"));
      return users.size === 1 && users.has("class") ? [`${path}: ${name}`] : [];
    });
  });
  expect(offenders).toEqual([]);
});

function isDeclarationName(node: ts.Identifier): boolean {
  const parent = node.parent;
  return (ts.isFunctionDeclaration(parent) || ts.isVariableDeclaration(parent) || ts.isPropertyAccessExpression(parent) || ts.isMethodDeclaration(parent) || ts.isPropertyDeclaration(parent)) && parent.name === node;
}

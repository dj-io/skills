import { expect, test } from "bun:test";
import ts from "typescript";

import { exportedValues } from "../exportedValues";
import { sourceFiles } from "../sourceFiles";

/** The names Next reads from a route file: a page or layout's component and metadata, a segment's config, and a route handler's methods. */
const nextExports = new Set(["default", "metadata", "viewport", "generateMetadata", "generateViewport", "generateStaticParams", "dynamic", "dynamicParams", "revalidate", "GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]);
/** Every route file but the styles beside the root layout, which follow the styling rules. */
const routes = sourceFiles.filter(({ path }) => path.startsWith("src/app/") && !path.endsWith(".styles.ts"));

/** What makes a route file do work of its own, not hand it to a feature module: a callback, a branch or a loop. */
function logicIn(ast: ts.SourceFile): string[] {
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isArrowFunction(node) || ts.isFunctionExpression(node)) found.push("a callback");
    if (ts.isIfStatement(node) || ts.isConditionalExpression(node) || ts.isSwitchStatement(node)) found.push("a branch");
    if (ts.isForStatement(node) || ts.isForOfStatement(node) || ts.isForInStatement(node) || ts.isWhileStatement(node)) found.push("a loop");
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return [...new Set(found)];
}

/** The exported functions whose bodies run past one statement. */
function longExports(ast: ts.SourceFile): string[] {
  return ast.statements.flatMap((statement) => {
    const exported = ts.canHaveModifiers(statement) && ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
    if (!exported || !ts.isFunctionDeclaration(statement) || !statement.body) return [];
    return statement.body.statements.length > 1 ? [statement.name?.text ?? "default"] : [];
  });
}

test("a route file exports only what Next reads from it", () => {
  const offenders = routes.flatMap(({ path, ast }) => exportedValues(ast).filter((name) => !nextExports.has(name)).map((name) => `${path}: ${name}`));
  expect(offenders).toEqual([]);
});

test("a route file wires Next to a feature module: each export hands off in one statement, with no callback, branch or loop of its own", () => {
  const offenders = routes.flatMap(({ path, ast }) => [
    ...longExports(ast).map((name) => `${path}: ${name} runs past one statement`),
    ...logicIn(ast).map((kind) => `${path}: holds ${kind}`),
  ]);
  expect(offenders).toEqual([]);
});

test("each thing a route file exports says, in a JSDoc, what it gives Next", () => {
  const offenders = routes.flatMap(({ path, ast }) =>
    ast.statements
      .filter((statement) => ts.canHaveModifiers(statement) && ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword))
      .filter((statement) => !ts.getJSDocCommentsAndTags(statement).length && !(ts.isVariableStatement(statement) && ts.getJSDocCommentsAndTags(statement.declarationList.declarations[0]).length))
      .map((statement) => `${path}: ${ts.isFunctionDeclaration(statement) ? (statement.name?.text ?? "default") : statement.getText(ast).split("=")[0].trim()}`),
  );
  expect(offenders).toEqual([]);
});

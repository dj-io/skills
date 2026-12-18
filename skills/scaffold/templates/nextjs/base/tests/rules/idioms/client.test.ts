import { expect, test } from "bun:test";
import ts from "typescript";

import { moduleImports } from "../moduleImports";
import { sourceFiles } from "../sourceFiles";

const src = sourceFiles.filter(({ path }) => path.startsWith("src/"));
const byPath = new Map(src.map((file) => [file.path, file]));
const importsOf = new Map(src.map((file) => [file.path, moduleImports(file).filter(({ typeOnly }) => !typeOnly)]));

/** Every module that runs on the client: those marked "use client", and everything they import. */
const clientGraph = (() => {
  const seen = new Set(src.filter(({ client }) => client).map(({ path }) => path));
  const queue = [...seen];
  while (queue.length)
    for (const { resolved } of importsOf.get(queue.pop()!) ?? [])
      if (resolved && byPath.has(resolved) && !seen.has(resolved)) {
        seen.add(resolved);
        queue.push(resolved);
      }
  return seen;
})();

/** Whether a module itself does something only the client can: hooks, handlers, browser APIs, motion, portals, or handing functions to a client component. */
function needsClient(ast: ts.SourceFile): boolean {
  const functions = new Set<string>();
  ast.statements.forEach((statement) => {
    if (ts.isFunctionDeclaration(statement) && statement.name) functions.add(statement.name.text);
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (declaration.initializer && (ts.isArrowFunction(declaration.initializer) || ts.isFunctionExpression(declaration.initializer)))
          functions.add(declaration.name.getText(ast));
  });
  let needs = false;
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && /^(use[A-Z]\w*|createPortal)$/.test(node.expression.text)) needs = true;
    if (ts.isIdentifier(node) && ["window", "document", "navigator", "requestAnimationFrame"].includes(node.text)) needs = true;
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && /^(m\.|AnimatePresence|LazyMotion|MotionConfig)/.test(node.tagName.getText())) needs = true;
    if (ts.isJsxAttribute(node)) {
      if (/^on[A-Z]/.test(node.name.getText())) needs = true;
      const value = node.initializer && ts.isJsxExpression(node.initializer) ? node.initializer.expression : undefined;
      if (value && (ts.isArrowFunction(value) || ts.isFunctionExpression(value) || (ts.isIdentifier(value) && functions.has(value.text)))) needs = true;
    }
    if (!needs) ts.forEachChild(node, visit);
  };
  visit(ast);
  return needs;
}

test('routes and page sections stay on the server: no "use client" on a route or on a component that lays out a section', () => {
  const offenders = src
    .filter(({ client }) => client)
    .filter(({ path, text }) => path.startsWith("src/app/") || /<(Section|FigureSection)\b/.test(text))
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test('"use client" marks a boundary: a module that needs nothing of the client, imported only by client modules, drops it', () => {
  const importers = (path: string) => src.filter((file) => importsOf.get(file.path)!.some(({ resolved }) => resolved === path));
  const offenders = src
    .filter(({ client, ast }) => client && !needsClient(ast))
    .filter(({ path }) => {
      const importedBy = importers(path);
      return importedBy.length > 0 && importedBy.every((file) => clientGraph.has(file.path));
    })
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

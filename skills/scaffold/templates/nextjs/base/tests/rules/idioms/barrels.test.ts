import { expect, test } from "bun:test";
import ts from "typescript";

import { sourceFiles } from "../sourceFiles";

/** Names a module imports, so an export of one of them can be told apart from a thing defined here. */
function importedNames(ast: ts.SourceFile): Set<string> {
  const names = new Set<string>();
  for (const statement of ast.statements) {
    const clause = ts.isImportDeclaration(statement) ? statement.importClause : undefined;
    if (!clause) continue;
    if (clause.name) names.add(clause.name.text);
    const bindings = clause.namedBindings;
    if (bindings && ts.isNamespaceImport(bindings)) names.add(bindings.name.text);
    if (bindings && ts.isNamedImports(bindings)) bindings.elements.forEach((element) => names.add(element.name.text));
  }
  return names;
}

/**
 * A split point is exported again on purpose: the module exists so a dynamic
 * `import()` loads just those features, in their own chunk after hydration,
 * as Motion's lazy loading asks.
 */
const SPLIT_POINTS = ["src/ui/motion/motionFeatures.ts"];

const line = (ast: ts.SourceFile, node: ts.Node) => ast.getLineAndCharacterOfPosition(node.getStart()).line + 1;

test("there are no index modules: a folder is not a module, so nothing imports one", () => {
  const offenders = sourceFiles.filter(({ path }) => /(^|\/)index\.tsx?$/.test(path)).map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("nothing is re-exported from another module: no `export … from`, for values or types", () => {
  const offenders = sourceFiles.flatMap(({ path, ast }) =>
    ast.statements.filter((statement) => ts.isExportDeclaration(statement) && statement.moduleSpecifier).map((statement) => `${path}:${line(ast, statement)}`),
  );
  expect(offenders).toEqual([]);
});

test("names are exported where they are defined: no export lists (`export { a, b }`)", () => {
  const offenders = sourceFiles.flatMap(({ path, ast }) =>
    ast.statements.filter((statement) => ts.isExportDeclaration(statement) && !statement.moduleSpecifier).map((statement) => `${path}:${line(ast, statement)}`),
  );
  expect(offenders).toEqual([]);
});

test("nothing imported is exported again under a new name: no `export const x = imported` or `export default imported`", () => {
  const offenders = sourceFiles.filter(({ path }) => !SPLIT_POINTS.includes(path)).flatMap(({ path, ast }) => {
    const imported = importedNames(ast);
    // A bare imported name, perhaps cast: `imported.length` is a value worked out here, not the import again.
    const isImported = (expression: ts.Expression | undefined) => {
      let node = expression;
      while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isParenthesizedExpression(node))) node = node.expression;
      return Boolean(node && ts.isIdentifier(node) && imported.has(node.text));
    };
    return ast.statements.flatMap((statement) => {
      if (ts.isExportAssignment(statement) && isImported(statement.expression)) return [`${path}:${line(ast, statement)}`];
      const exported = ts.canHaveModifiers(statement) && ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword);
      if (!exported || !ts.isVariableStatement(statement)) return [];
      return statement.declarationList.declarations.filter((declaration) => isImported(declaration.initializer)).map((declaration) => `${path}:${line(ast, declaration)}`);
    });
  });
  expect(offenders).toEqual([]);
});

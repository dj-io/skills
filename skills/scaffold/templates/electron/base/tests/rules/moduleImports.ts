import { existsSync } from "node:fs";
import ts from "typescript";

import type { SourceFile } from "./sourceFiles";

/** One import in a module: what it names, the repo file it resolves to if it is one of ours, and whether it brings in types alone. */
export type ModuleImport = { specifier: string; resolved?: string; typeOnly: boolean };

const ROOT = new URL("../../", import.meta.url).pathname;

/** Each alias, and the folder it stands for. */
const aliases: Record<string, string> = {
  "@desktop/": "apps/desktop/src/",
  "@renderer/": "apps/renderer/src/",
  "@contracts/": "packages/contracts/src/",
};

/** Every static and dynamic import in `file`, resolved through the aliases and relative paths. */
export function moduleImports(file: SourceFile): ModuleImport[] {
  const found: ModuleImport[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier))
      found.push({ specifier: node.moduleSpecifier.text, resolved: resolve(file, node.moduleSpecifier.text), typeOnly: importsTypesOnly(node) });
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && ts.isStringLiteral(node.arguments[0]))
      found.push({ specifier: node.arguments[0].text, resolved: resolve(file, node.arguments[0].text), typeOnly: false });
    ts.forEachChild(node, visit);
  };
  visit(file.ast);
  return found;
}

/** The repo file an import names, when it names one of ours. */
function resolve(file: SourceFile, specifier: string): string | undefined {
  const alias = Object.keys(aliases).find((prefix) => specifier.startsWith(prefix));
  const base = alias ? aliases[alias] + specifier.slice(alias.length) : specifier.startsWith(".") ? new URL(specifier, `file:///${file.path}`).pathname.slice(1) : undefined;
  if (base === undefined) return undefined;
  return ["", ".ts", ".tsx"].map((extension) => base + extension).find((path) => /\.tsx?$/.test(path) && existsSync(ROOT + path));
}

/** Whether an import brings in types alone: `import type { A }`, or `import { type A, type B }`. */
function importsTypesOnly(node: ts.ImportDeclaration): boolean {
  const clause = node.importClause;
  if (!clause) return false;
  if (clause.isTypeOnly) return true;
  const bindings = clause.namedBindings;
  return !clause.name && bindings !== undefined && ts.isNamedImports(bindings) && bindings.elements.every((element) => element.isTypeOnly);
}

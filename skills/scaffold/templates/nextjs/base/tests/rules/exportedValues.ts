import ts from "typescript";

/** The names of the values a module exports (types aside), with "default" for a default export and "re-export" for `export … from`. */
export function exportedValues(ast: ts.SourceFile): string[] {
  const names: string[] = [];
  for (const statement of ast.statements) {
    if (ts.isExportAssignment(statement)) names.push("default");
    if (ts.isExportDeclaration(statement) && !statement.isTypeOnly) names.push("re-export");
    const modifiers = ts.canHaveModifiers(statement) ? (ts.getModifiers(statement) ?? []) : [];
    if (!modifiers.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (modifiers.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword)) names.push("default");
    else if ((ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) && statement.name) names.push(statement.name.text);
    else if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations) names.push(declaration.name.getText(ast));
  }
  return names;
}

import { expect, test } from "bun:test";
import ts from "typescript";

import { exportedValues } from "../exportedValues";
import { sourceFiles } from "../sourceFiles";

const MAX_LINES = 300;
const base = (path: string) => path.split("/").pop()!.replace(/\.tsx?$/, "");
const isRoute = (path: string) => path.startsWith("src/app/");
const isTokens = (path: string) => path.endsWith(".stylex.ts");
const isTest = (path: string) => /\.(spec|test)\.ts$/.test(path);
const isScript = (path: string) => /^scripts\/[^/]+\.ts$/.test(path);
const isStyles = (path: string) => path.endsWith(".styles.ts");
/** Files Next.js or StyleX shape for us: route files export what Next asks for; a token file is one per concern; a styles file exports `styles` (styling.test.ts). */
const conventional = (path: string) => isRoute(path) || isTokens(path) || isTest(path) || isStyles(path);

test("every module exports one thing: a component, hook, function, class or data object", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !conventional(path))
    .map(({ path, ast }) => ({ path, exports: exportedValues(ast) }))
    .filter(({ exports }) => exports.length > 1)
    .map(({ path, exports }) => `${path}: ${exports.join(", ")}`);
  expect(offenders).toEqual([]);
});

/** A constant's camelCase name, for its file: `HERO_BALL_INDEX` lives in `heroBallIndex`. */
const camelOf = (constant: string) => constant.toLowerCase().replace(/_([a-z0-9])/g, (_, letter: string) => letter.toUpperCase());

test("a module is named exactly as its export: PascalCase for a component or class, camelCase otherwise (a factory `createX` lives in `x`, a constant in its camelCase name, a lone type under its own name)", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !conventional(path) && !isScript(path))
    .flatMap(({ path, ast }) => {
      const file = base(path);
      const [name] = exportedValues(ast);
      if (name === "default") return /^[a-z][a-zA-Z0-9]*$/.test(file) ? [] : [`${path}: default export in a file not named in camelCase`];
      if (!name) {
        const types = ast.statements.filter((statement) => (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) && ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));
        const named = types.length === 1 ? (types[0] as ts.TypeAliasDeclaration).name.text : undefined;
        return (named ? file === named : /^[a-z][a-zA-Z0-9]*$/.test(file)) ? [] : [`${path}: types-only module misnamed`];
      }
      const factory = /^(create|attach)([A-Z]\w*)$/.exec(name);
      const accepted = [name, camelOf(name), factory ? factory[2][0].toLowerCase() + factory[2].slice(1) : ""];
      const allCaps = /^[A-Z][A-Z0-9_]+$/.test(name);
      return (allCaps ? file === camelOf(name) : accepted.includes(file)) ? [] : [`${path}: exports ${name}`];
    });
  expect(offenders).toEqual([]);
});

test("script entry points export nothing", () => {
  const offenders = sourceFiles.filter(({ path, ast }) => isScript(path) && exportedValues(ast).length > 0).map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("names are camelCase or PascalCase: no kebab-case, no snake_case", () => {
  const offenders = sourceFiles
    .filter(({ path }) => !(isRoute(path) && /^(page|layout|not-found|icon|loading|error)$/.test(base(path))))
    .filter(({ path }) => !/^[a-zA-Z][a-zA-Z0-9]*(\.stylex|\.styles|\.spec|\.test)?$/.test(base(path)))
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

/** A folder of the docs' that groups pages, as the sidebar does: straight under src/docs/, every folder in it a page holding its own component. */
function isDocsGroup(folder: string, folders: ReadonlySet<string>): boolean {
  if (!/^src\/docs\/[^/]+$/.test(folder)) return false;
  const pages = [...folders].filter((each) => each.startsWith(`${folder}/`) && each.split("/").length === folder.split("/").length + 1);
  return pages.length > 0 && pages.every((page) => sourceFiles.some(({ path }) => path === `${page}/${page.split("/").pop()}.tsx`));
}

/** A feature module, straight under src/: camelCase, as every module is, even when it holds its entry component (docs/Docs.tsx). */
const isFeatureModule = (folder: string) => /^src\/[^/]+$/.test(folder);

test("a folder named after the component it holds is PascalCase (Hero/Hero.tsx), as is a group of the docs' pages (Tools/YourTools/); a feature module (docs/) and every other folder is camelCase", () => {
  const folders = new Set(sourceFiles.flatMap(({ path }) => path.split("/").slice(0, -1).map((_, i, segments) => segments.slice(0, i + 1).join("/"))));
  const offenders = [...folders]
    .filter((folder) => !folder.startsWith("src/app"))
    .filter((folder) => {
      const name = folder.split("/").pop()!;
      const holdsItsComponent = sourceFiles.some(({ path }) => path === `${folder}/${name[0].toUpperCase()}${name.slice(1)}.tsx`);
      return (holdsItsComponent || isDocsGroup(folder, folders)) && !isFeatureModule(folder) ? !/^[A-Z]/.test(name) : !/^[a-z][a-zA-Z0-9]*$/.test(name);
    });
  expect(offenders).toEqual([]);
});

test("a module defines one unit: at most one component or class, exported or not; its other functions are that unit's helpers", () => {
  const isComponentOrClass = (statement: ts.Statement) =>
    ts.isClassDeclaration(statement) ||
    (ts.isFunctionDeclaration(statement) && Boolean(statement.name && /^[A-Z]/.test(statement.name.text))) ||
    (ts.isVariableStatement(statement) &&
      statement.declarationList.declarations.some((declaration) => ts.isIdentifier(declaration.name) && /^[A-Z][a-z]/.test(declaration.name.text) && declaration.initializer !== undefined && (ts.isArrowFunction(declaration.initializer) || ts.isFunctionExpression(declaration.initializer))));
  const offenders = sourceFiles
    .filter(({ path }) => !isTest(path))
    .map(({ path, ast }) => ({ path, units: ast.statements.filter(isComponentOrClass).length }))
    .filter(({ units }) => units > 1)
    .map(({ path, units }) => `${path}: ${units} components or classes`);
  expect(offenders).toEqual([]);
});

test(`no module grows past ${MAX_LINES} lines: one that does has taken on a second concern`, () => {
  const offenders = sourceFiles
    .filter(({ text }) => !text.includes("Generated by scripts/"))
    .map(({ path, text }) => ({ path, lines: text.split("\n").length }))
    .filter(({ lines }) => lines > MAX_LINES)
    .map(({ path, lines }) => `${path}: ${lines} lines`);
  expect(offenders).toEqual([]);
});

test("no module is sectioned with divider comments: its sections are modules", () => {
  const offenders = sourceFiles.filter(({ text }) => /^\s*(\/\/|\/\*+|\*)\s*[-=*#]{4,}/m.test(text)).map(({ path }) => path);
  expect(offenders).toEqual([]);
});

const isExported = (statement: ts.Statement) => ts.canHaveModifiers(statement) && Boolean(ts.getModifiers(statement)?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));
const helperName = (statement: ts.Statement) => (ts.isFunctionDeclaration(statement) && !isExported(statement) ? statement.name?.text : undefined);

/** The name of a module's export when it's a plain function: not a component (PascalCase) nor a hook (`useX`), which build up to their export instead. */
function plainFunctionExport(statement: ts.Statement): string | undefined {
  const declaration = ts.isVariableStatement(statement) ? statement.declarationList.declarations[0] : undefined;
  const isFunction = ts.isFunctionDeclaration(statement) || (declaration?.initializer !== undefined && (ts.isArrowFunction(declaration.initializer) || ts.isFunctionExpression(declaration.initializer)));
  const name = ts.isFunctionDeclaration(statement) ? statement.name?.text : declaration && ts.isIdentifier(declaration.name) ? declaration.name.text : undefined;
  return isFunction && name && /^[a-z]/.test(name) && !/^use[A-Z]/.test(name) ? name : undefined;
}

/** Whether `statement` mentions the identifier `name` anywhere in its body. */
function mentions(statement: ts.Node, name: string): boolean {
  return ts.isIdentifier(statement) ? statement.text === name : Boolean(ts.forEachChild(statement, (child) => mentions(child, name) || undefined));
}

/** The helpers out of place in one module: in a plain function's module, any above the export or above the first function that calls it; anywhere else, any below the export. */
function misplacedHelpers(path: string, ast: ts.SourceFile): string[] {
  const statements = [...ast.statements];
  const exportAt = statements.findIndex((statement) => isExported(statement) && (ts.isFunctionDeclaration(statement) || ts.isVariableStatement(statement) || ts.isClassDeclaration(statement)));
  if (exportAt < 0) return [];
  if (!plainFunctionExport(statements[exportAt]))
    return statements.slice(exportAt + 1).flatMap((statement) => (helperName(statement) ? [`${path}: ${helperName(statement)} is below the export`] : []));
  return statements.flatMap((statement, index) => {
    const name = helperName(statement);
    if (!name) return [];
    if (index < exportAt) return [`${path}: ${name} is above the export`];
    const firstCaller = statements.findIndex((other, at) => at !== index && (at === exportAt || helperName(other)) && mentions(other, name));
    return firstCaller > index ? [`${path}: ${name} is above its first caller`] : [];
  });
}

test("a module that exports a plain function opens with it, each helper below the first function that calls it (the stepdown rule); a component, hook, class or data object comes last, its helpers above it", () => {
  const offenders = sourceFiles
    .filter(({ path }) => (path.startsWith("src/") || path.startsWith("scripts/")) && !isTest(path))
    .flatMap(({ path, ast }) => misplacedHelpers(path, ast));
  expect(offenders).toEqual([]);
});

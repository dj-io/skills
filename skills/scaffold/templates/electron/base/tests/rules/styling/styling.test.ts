import { expect, test } from "bun:test";
import ts from "typescript";

import { exportedValues } from "../exportedValues";
import { moduleImports } from "../moduleImports";
import { codeOf } from "../codeOf";
import { sourceFiles } from "../sourceFiles";

const isStyles = (path: string) => path.endsWith(".styles.ts");
const isInUi = (path: string) => codeOf(path)?.side === "renderer" && Boolean(codeOf(path)?.inner.startsWith("ui/"));
const isOutsideUi = (path: string) => codeOf(path)?.side === "renderer" && !isInUi(path);
/** The component a styles file styles: `Hero.styles.ts` styles `Hero.tsx`. */
const componentOf = (path: string) => path.replace(/\.styles\.ts$/, ".tsx");
const importers = (path: string) => sourceFiles.filter((file) => moduleImports(file).some(({ resolved }) => resolved === path)).map((file) => file.path);

test("outside ui/, a component draws with the primitives' props; placement they don't cover goes in its sibling Name.styles.ts", () => {
  const offenders = sourceFiles
    .filter(({ path }) => isOutsideUi(path) && path.endsWith(".tsx"))
    .filter(({ text }) => /\bstylex\.(create|keyframes)\(/.test(text))
    .map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("a styles file sits beside the one component it styles, exports only `styles`, and only that component imports it", () => {
  const paths = new Set(sourceFiles.map(({ path }) => path));
  const offenders = sourceFiles
    .filter(({ path }) => isStyles(path))
    .flatMap(({ path, ast }) => {
      const component = componentOf(path);
      const problems = [
        !paths.has(component) && `no ${component} beside it`,
        exportedValues(ast).join() !== "styles" && `exports ${exportedValues(ast).join(", ") || "nothing"}, not styles`,
        importers(path).some((importer) => importer !== component) && `imported by ${importers(path).filter((importer) => importer !== component).join(", ")}`,
      ];
      return problems.filter(Boolean).map((problem) => `${path}: ${problem}`);
    });
  expect(offenders).toEqual([]);
});

/**
 * What a feature may set on its own elements: where they sit and how big
 * they are, and how they lay out their children, at any breakpoint. Colour,
 * background, border, radius, shadow, type, padding, overflow, transitions
 * and states are looks, and every look is a ui/ element or a variant of one.
 */
const placement = /^(display|visibility|position|inset\w*|top|right|bottom|left|zIndex|margin\w*|gap|rowGap|columnGap|width|height|inlineSize|blockSize|(min|max)(Width|Height|InlineSize|BlockSize)|aspectRatio|flex\w*|grid\w*|align\w*|justify\w*|place\w*|order)$/;

/** Each property a styles file sets, as `style.property`, and each keyframes it defines. */
function setProperties(ast: ts.SourceFile): string[] {
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (ts.isCallExpression(node) && node.expression.getText() === "stylex.keyframes") found.push("stylex.keyframes");
    if (ts.isCallExpression(node) && node.expression.getText() === "stylex.create" && node.arguments[0] && ts.isObjectLiteralExpression(node.arguments[0])) {
      for (const style of node.arguments[0].properties) {
        if (!ts.isPropertyAssignment(style)) continue;
        const body = styleBody(style.initializer);
        for (const property of body?.properties ?? []) if (property.name) found.push(`${style.name.getText()}.${property.name.getText()}`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(ast);
  return found;
}

/** A style's object: as written, or returned by a dynamic style's arrow. */
function styleBody(node: ts.Expression): ts.ObjectLiteralExpression | undefined {
  let body: ts.Node = node;
  if (ts.isArrowFunction(body)) body = body.body;
  while (ts.isParenthesizedExpression(body)) body = body.expression;
  return ts.isObjectLiteralExpression(body) ? body : undefined;
}

test("outside ui/, a styles file only places: every look is a ui/ element or a variant of one", () => {
  const offenders = sourceFiles
    .filter(({ path }) => isStyles(path) && isOutsideUi(path))
    .flatMap(({ path, ast }) =>
      setProperties(ast)
        .filter((set) => !placement.test(set.split(".").at(-1) ?? ""))
        .map((set) => `${path}: ${set}`),
    );
  expect(offenders).toEqual([]);
});

test("the design system keeps its styles in its components: ui/ has no styles files", () => {
  expect(sourceFiles.filter(({ path }) => isInUi(path) && isStyles(path)).map(({ path }) => path)).toEqual([]);
});

/** Each token a token file defines, as `group.key`: `color.ink`, `space.md`. */
const tokens = sourceFiles
  .filter(({ path }) => path.endsWith(".stylex.ts"))
  .flatMap(({ path, text }) =>
    [...text.matchAll(/export const (\w+) = stylex\.define(?:Vars|Consts)\(\{([\s\S]*?)\n\}\);/g)].flatMap(([, group, body]) =>
      [...body.matchAll(/^ {2}(\w+):/gm)].map(([, key]) => ({ path, group, key })),
    ),
  );

/** The names a file reads a token group under: its own name, or the alias it's imported as (`radius as radii`). */
function groupNames(text: string, group: string): string[] {
  const aliases = [...text.matchAll(new RegExp(`\\b${group}\\s+as\\s+(\\w+)`, "g"))].map(([, alias]) => alias);
  return [group, ...aliases];
}

test("every token is read somewhere: one nothing reads is deleted, not kept for later", () => {
  const readers = sourceFiles.filter(({ path }) => codeOf(path) && !path.endsWith(".stylex.ts"));
  const offenders = tokens
    .filter(({ group, key }) => !readers.some(({ text }) => groupNames(text, group).some((name) => new RegExp(`\\b${name}\\.${key}\\b`).test(text))))
    .map(({ path, group, key }) => `${path}: ${group}.${key}`);
  expect(offenders).toEqual([]);
});

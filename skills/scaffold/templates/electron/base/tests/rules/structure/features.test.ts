import { expect, test } from "bun:test";

import { codeOf, type Side } from "../codeOf";
import { sourceFiles } from "../sourceFiles";

/** The folders on each side that are the app's machinery rather than a feature: they need no twin. */
const machinery: Record<Side, ReadonlySet<string>> = {
  desktop: new Set(["app", "bridge", "database", "window"]),
  renderer: new Set(["app", "bridge", "ui"]),
  contracts: new Set(["bridge"]),
};

/** The folder on each side that holds its features. */
const featureRoot: Record<Side, string> = { desktop: "main/", renderer: "", contracts: "" };

/** The features each side has: the folders straight under its feature root, machinery aside. */
function featuresOf(side: Side): Set<string> {
  const folders = sourceFiles.flatMap(({ path }) => {
    const code = codeOf(path);
    if (code?.side !== side || !code.inner.startsWith(featureRoot[side])) return [];
    const parts = code.inner.slice(featureRoot[side].length).split("/");
    return parts.length > 1 ? [parts[0]] : [];
  });
  return new Set(folders.filter((folder) => !machinery[side].has(folder)));
}

test("the rules read every package: a reader that finds no files would pass every rule", () => {
  const sides = new Set(sourceFiles.flatMap(({ path }) => codeOf(path)?.side ?? []));
  expect([...sides].sort()).toEqual(["contracts", "desktop", "renderer"]);
});

test("each feature has a folder of the same name in main (src/main/), the renderer (src/) and the contracts (src/), so the app maps 1:1 onto each package", () => {
  const sides: Side[] = ["desktop", "renderer", "contracts"];
  const all = new Set(sides.flatMap((side) => [...featuresOf(side)]));
  const offenders = [...all].flatMap((feature) => sides.filter((side) => !featuresOf(side).has(feature)).map((side) => `${feature}: no folder in ${side}`));
  expect(offenders).toEqual([]);
});

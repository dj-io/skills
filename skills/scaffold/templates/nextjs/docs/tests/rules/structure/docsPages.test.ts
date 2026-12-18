import { existsSync } from "node:fs";
import { expect, test } from "bun:test";
import { Glob } from "bun";

import { docsNav } from "@/docs/catalog/docsNav";
import { docsPageFile } from "@/docs/catalog/docsPageFile";
import { parseDocsMarkdown } from "@/docs/md/parseDocsMarkdown";

import { sourceFiles } from "../sourceFiles";

const ROOT = new URL("../../../", import.meta.url).pathname;
/** Every page the sidebar lists: its group, its slug, and the Markdown file it's read from. */
const pages = docsNav.flatMap(({ group, pages }) => pages.map(({ slug }) => ({ group, slug, file: `src/docs/${docsPageFile(group, slug)}` })));
/** A page's folder and the component named for it: `src/docs/GetStarted/Quickstart/Quickstart.tsx`. */
const componentOf = (file: string) => {
  const folder = file.slice(0, file.lastIndexOf("/"));
  return `${folder}/${folder.split("/").pop()}.tsx`;
};

test("every docs page lives in its own folder, under its group's, as the sidebar lists it: its Markdown and the component named for it", () => {
  const offenders = pages.flatMap(({ file }) => [file, componentOf(file)].filter((path) => !existsSync(ROOT + path)).map((path) => `missing ${path}`));
  expect(offenders).toEqual([]);
});

test("every Markdown file in the docs is a page the sidebar lists", () => {
  const listed = new Set(pages.map(({ file }) => file));
  const stray = [...new Glob("src/docs/**/*.md").scanSync(ROOT)].filter((path) => !listed.has(path));
  expect(stray).toEqual([]);
});

test("the route to /docs/<slug> knows every page but the overview, by its own component", () => {
  const registry = sourceFiles.find(({ path }) => path === "src/docs/catalog/docsPages.ts")!.text;
  const offenders = pages.filter(({ slug }) => slug !== "overview" && !registry.includes(`"${slug}":`)).map(({ slug }) => slug);
  expect(offenders).toEqual([]);
});

test("headings with the same words get their own ids, so links and search land on one each", () => {
  const { toc } = parseDocsMarkdown("# Page\n\n## Errors\n\n### Errors\n\n## Errors 2\n\n## Errors\n");
  expect(toc.map(({ id }) => id)).toEqual(["errors", "errors-2", "errors-2-2", "errors-3"]);
});

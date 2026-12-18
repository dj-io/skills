import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { docsHref } from "@/docs/catalog/docsHref";
import { docsNav } from "@/docs/catalog/docsNav";

/** Every docs page's address, in sidebar order. */
const pages = docsNav.flatMap(({ pages }) => pages.map(({ slug }) => docsHref(slug)));
/** Pages that between them draw every kind of block the docs have: code groups, lists and the overview's page index. Add one when a page draws a block none of these do. */
const representative = ["/docs", "/docs/quickstart"];

/** The ids a page's headings carry, fetched once per page. */
const idsByPage = new Map<string, Set<string>>();

/** The ids on the page at `path`, from its built HTML. */
async function idsOn(page: Page, path: string): Promise<Set<string>> {
  const known = idsByPage.get(path);
  if (known) return known;
  const html = await (await page.request.get(path)).text();
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  idsByPage.set(path, ids);
  return ids;
}

/** Every link on the page into the docs, as the page it leads to and the heading, if any: `#step-1-get-a-key` on the Quickstart is `/docs/quickstart` and `step-1-get-a-key`. */
async function docsLinks(page: Page, from: string): Promise<Array<{ href: string; path: string; id?: string }>> {
  const hrefs = await page.locator("main a[href]").evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
  return [...new Set(hrefs)]
    .filter((href) => href.startsWith("/docs") || href.startsWith("#"))
    .map((href) => {
      const [path, id] = href.split("#");
      return { href, path: path || from, id: id || undefined };
    });
}

test("every docs page renders with no errors, serves its Markdown, and every docs link on it lands on a page and heading that exist", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => response.status() >= 400 && errors.push(`${response.status()} ${response.url()}`));
  const broken: string[] = [];
  for (const path of pages) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect((await page.request.get(`${path}.md`)).status(), `${path}.md`).toBe(200);
    for (const link of await docsLinks(page, path)) {
      const target = await page.request.get(link.path);
      if (target.status() !== 200) broken.push(`${path} → ${link.href}: ${target.status()}`);
      else if (link.id && !(await idsOn(page, link.path)).has(link.id)) broken.push(`${path} → ${link.href}: no such heading`);
    }
  }
  expect(broken).toEqual([]);
  expect(errors).toEqual([]);
});

test("the docs for LLMs and the search index serve", async ({ request }) => {
  for (const path of ["/llms.txt", "/llms-full.txt"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(await response.text(), path).toContain("# ");
  }
  const sections = await (await request.get("/docs/search.json")).json();
  expect(sections.length).toBeGreaterThan(pages.length);
});

for (const path of representative)
  for (const colorScheme of ["light", "dark"] as const)
    test(`${path} has no accessibility violations in the ${colorScheme} scheme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
    });

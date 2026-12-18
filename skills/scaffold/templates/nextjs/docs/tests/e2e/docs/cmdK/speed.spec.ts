import { expect, type Page, test } from "@playwright/test";

import { searchCopy } from "@/docs/CmdK/searchCopy";

import { budgets } from "../../budgets";

/**
 * Milliseconds, timed in the page, from just before `act` until `ready`
 * first holds in the DOM: a MutationObserver checks it on every change, so
 * the wait is for the page, not for Playwright's round trips. Acts are bare
 * mouse moves and key presses, not Playwright's `click()` or `hover()`, whose
 * checks before acting would be timed too.
 */
async function timeUntil(page: Page, ready: string, act: () => Promise<unknown>): Promise<number> {
  await page.evaluate((check) => {
    const win = window as unknown as { readyAt?: Promise<number> };
    win.readyAt = new Promise((resolve) => {
      const met = new Function(`return (${check})`) as () => boolean;
      const observer = new MutationObserver(() => met() && (observer.disconnect(), resolve(performance.now())));
      observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true });
    });
  }, ready);
  const start = await page.evaluate(() => performance.now());
  await act();
  return (await page.evaluate(() => (window as unknown as { readyAt: Promise<number> }).readyAt)) - start;
}

/** The heading the preview shows, as a check `timeUntil` can run. */
const previewShows = (title: string) => `document.querySelector('[role="dialog"] section h2')?.textContent === ${JSON.stringify(title)}`;

test("⌘K opens with every page listed, searches and previews within budget", async ({ page }) => {
  await page.goto("/docs/quickstart");
  await page.waitForLoadState("networkidle");
  const timings: Record<string, number> = {};

  // The index loads once the page is idle, so by now it's ready: the first open waits on nothing but drawing.
  const trigger = (await page.getByRole("button", { name: searchCopy.trigger }).boundingBox())!;
  timings.firstOpen = await timeUntil(page, `document.querySelectorAll('[role="option"]').length > 0`, () =>
    page.mouse.click(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2),
  );
  const input = page.getByRole("combobox", { name: searchCopy.label });
  timings.results = await timeUntil(page, `document.querySelector('[role="option"]')?.textContent?.startsWith("Step 1: Get a key")`, () => input.fill("get a key"));
  await input.fill("request");
  await expect(page.getByRole("option").nth(3)).toBeVisible();

  const target = page.getByRole("option").nth(2);
  const third = (await target.locator("p").first().textContent()) ?? "";
  const box = (await target.boundingBox())!;
  timings.hoverPreview = await timeUntil(page, previewShows(third), () => page.mouse.move(box.x + box.width / 2, box.y + box.height / 2));
  const fourth = (await page.getByRole("option").nth(3).locator("p").first().textContent()) ?? "";
  timings.arrowPreview = await timeUntil(page, previewShows(fourth), () => page.keyboard.press("ArrowDown"));

  test.info().annotations.push({ type: "timings", description: JSON.stringify(timings) });
  expect(timings.firstOpen, "first open, index loaded").toBeLessThan(budgets.cmdK.firstOpen);
  expect(timings.results, "results for a query").toBeLessThan(budgets.cmdK.results);
  expect(timings.hoverPreview, "preview, on hover").toBeLessThan(budgets.cmdK.preview);
  expect(timings.arrowPreview, "preview, on an arrow key").toBeLessThan(budgets.cmdK.preview);
});

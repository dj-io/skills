import { expect, type Page, test } from "@playwright/test";

import { budgets } from "../budgets";
import { sitePages } from "../sitePages";

const views = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 390, height: 844 },
] as const;

/** A layout shift the reader didn't cause: how far the page moved, and what moved. */
type Shift = { value: number; moved: string[] };

/** Records every layout shift from the first paint, before the page's own scripts run. */
async function recordShifts(page: Page) {
  await page.addInitScript(() => {
    const shifts: Array<{ value: number; moved: string[] }> = [];
    (window as unknown as { shifts: typeof shifts }).shifts = shifts;
    const describe = (node: Node | null) => {
      const element = node instanceof Element ? node : node?.parentElement;
      if (!element) return "?";
      const label = element.getAttribute("aria-label") ?? element.textContent?.trim().slice(0, 40) ?? "";
      return `${element.tagName.toLowerCase()} "${label}"`;
    };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<PerformanceEntry & { value: number; hadRecentInput: boolean; sources: Array<{ node: Node | null }> }>)
        if (!entry.hadRecentInput) shifts.push({ value: entry.value, moved: entry.sources.map((source) => describe(source.node)) });
    }).observe({ type: "layout-shift", buffered: true });
  });
}

/** Scrolls the page top to bottom, so everything below the fold draws and settles, then reads what shifted. */
async function shiftsWhileScrolled(page: Page): Promise<Shift[]> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  });
  await page.waitForTimeout(500);
  return page.evaluate(() => (window as unknown as { shifts: Shift[] }).shifts);
}

for (const view of views)
  test(`no page shifts its layout as it loads and scrolls: ${view.name}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width: view.width, height: view.height });
    await recordShifts(page);
    const over: string[] = [];
    for (const path of sitePages) {
      await page.goto(path);
      const shifts = await shiftsWhileScrolled(page);
      const total = shifts.reduce((sum, shift) => sum + shift.value, 0);
      test.info().annotations.push({ type: path, description: total.toFixed(4) });
      if (total > budgets.layoutShift) over.push(`${path}: ${total.toFixed(4)}, moved ${[...new Set(shifts.flatMap((shift) => shift.moved))].join(", ")}`);
    }
    expect(over).toEqual([]);
  });

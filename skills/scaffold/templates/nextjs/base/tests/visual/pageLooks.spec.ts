import { expect, test } from "@playwright/test";

const views = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 390, height: 844 },
];

/** How long the page settles after loading, and each part after scrolling to it, in ms: fonts and reveals. */
const SETTLE = { page: 2500, part: 600 };
/** The share of a part's pixels that may differ before it counts as changed: anti-aliasing, not layout. */
const MAX_DIFF = 0.002;

for (const scheme of ["light", "dark"] as const)
  for (const view of views)
    test(`every part of the page looks as it did: ${view.name}, ${scheme}`, async ({ page }) => {
      test.setTimeout(120_000);
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.setViewportSize({ width: view.width, height: view.height });
      for (const path of ["/", "/missing-page"]) {
        await page.goto(path);
        await page.waitForTimeout(SETTLE.page);
        const parts = page.locator("header, main > section, main > div > section, footer");
        const count = await parts.count();
        for (let i = 0; i < count; i++) {
          const part = parts.nth(i);
          await part.scrollIntoViewIfNeeded();
          await page.waitForTimeout(SETTLE.part);
          await expect(part).toHaveScreenshot(`${path === "/" ? "home" : "404"}-${i}-${view.name}-${scheme}.png`, { maxDiffPixelRatio: MAX_DIFF, animations: "disabled" });
        }
      }
    });

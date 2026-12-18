import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { searchCopy } from "@/docs/CmdK/searchCopy";

test("the docs search opens on ⌘K and Ctrl K, finds a section, previews it, and opens it with Enter", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => response.status() >= 400 && errors.push(`${response.status()} ${response.url()}`));

  await page.goto("/docs/quickstart");
  // The shortcut is heard only once the page has hydrated, so wait for its scripts to finish loading.
  await page.waitForLoadState("networkidle");
  const dialog = page.getByRole("dialog", { name: searchCopy.label });
  for (const shortcut of ["Meta+K", "Control+K"]) {
    await page.keyboard.press(shortcut);
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }

  await page.getByRole("button", { name: searchCopy.trigger }).click();
  await page.getByRole("combobox", { name: searchCopy.label }).fill("get a key");
  const first = page.getByRole("option").first();
  await expect(first).toContainText("Step 1: Get a key");
  await expect(dialog.getByRole("heading", { name: "Step 1: Get a key" })).toBeVisible();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/docs\/quickstart#step-1-get-a-key$/);
  await expect(dialog).toBeHidden();
  expect(errors).toEqual([]);
});

for (const colorScheme of ["light", "dark"] as const)
  test(`the open docs search has no accessibility violations in the ${colorScheme} scheme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    await page.goto("/docs/quickstart");
    await page.getByRole("button", { name: searchCopy.trigger }).click();
    await page.getByRole("combobox", { name: searchCopy.label }).fill("request");
    await expect(page.getByRole("option").first()).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .include('[role="dialog"]')
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
  });

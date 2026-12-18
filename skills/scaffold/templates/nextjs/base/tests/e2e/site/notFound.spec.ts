import { expect, test } from "@playwright/test";

import { notFoundCopy } from "@/site/NotFound/notFoundCopy";

test("an unknown address shows the 404 with its way home", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(notFoundCopy.title);
  await expect(page.getByRole("link", { name: notFoundCopy.home })).toBeVisible();
});

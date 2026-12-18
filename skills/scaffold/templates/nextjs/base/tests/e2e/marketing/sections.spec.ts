import { expect, test } from "@playwright/test";

import { heroCopy } from "@/marketing/Hero/heroCopy";

/** The home page's section headings, top to bottom. Add each new section's title here. */
const headings = [heroCopy.headline];

test("every section of the home page renders, in order, with no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => response.status() >= 400 && errors.push(`${response.status()} ${response.url()}`));

  await page.goto("/");
  const tops: number[] = [];
  for (const name of headings) {
    const heading = page.getByRole("heading", { name, exact: true }).first();
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
    tops.push(await heading.evaluate((element) => element.getBoundingClientRect().top + window.scrollY));
  }
  expect([...tops].sort((a, b) => a - b)).toEqual(tops);
  expect(errors).toEqual([]);
});

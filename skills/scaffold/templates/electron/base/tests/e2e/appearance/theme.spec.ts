import { expect, test } from "@playwright/test";

import { launchApp } from "../launchApp";

test("a picked theme crosses to main, is kept in the database, applies to the window, and is still picked after a relaunch", async () => {
  const first = await launchApp();
  const theme = first.window.getByRole("radiogroup", { name: "Theme" });
  await expect(theme.getByRole("radio", { name: "System" })).toBeChecked();
  await theme.getByRole("radio", { name: "Dark" }).click();
  await expect(theme.getByRole("radio", { name: "Dark" })).toBeChecked();
  // Playwright emulates a light scheme in the page, so ask main what it applied.
  await expect.poll(() => first.app.evaluate(({ nativeTheme }) => nativeTheme.themeSource)).toBe("dark");
  await first.app.close();

  const second = await launchApp(first.profile);
  await expect(second.window.getByRole("radiogroup", { name: "Theme" }).getByRole("radio", { name: "Dark" })).toBeChecked();
  await second.app.close();
});

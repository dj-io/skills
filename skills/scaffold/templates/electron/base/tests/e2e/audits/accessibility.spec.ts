import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { launchApp } from "../launchApp";

for (const scheme of ["light", "dark"] as const)
  test(`the window has no accessibility violations in the ${scheme} scheme`, async () => {
    const { app, window } = await launchApp();
    await window.emulateMedia({ colorScheme: scheme });
    // Legacy mode runs axe in the window itself: Electron can't open the extra page axe uses otherwise.
    const { violations } = await new AxeBuilder({ page: window }).setLegacyMode(true).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(" ")).join(", ")}`)).toEqual([]);
    await app.close();
  });

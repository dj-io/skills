import { expect, test } from "@playwright/test";

import { launchApp } from "../launchApp";

test("the page has no Node and no raw IPC: only the contracts the preload exposes", async () => {
  const { app, window } = await launchApp();
  const reach = await window.evaluate(() => ({
    require: typeof (globalThis as { require?: unknown }).require,
    process: typeof (globalThis as { process?: unknown }).process,
    features: Object.keys((window as unknown as { app: object }).app),
  }));
  expect(reach).toEqual({ require: "undefined", process: "undefined", features: ["appearance"] });
  await app.close();
});

test("the page is served from app:// under a content security policy that blocks inline scripts", async () => {
  const { app, window } = await launchApp();
  expect(new URL(window.url()).protocol).toBe("app:");
  const ran = await window.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "document.body.dataset.inlineScriptRan = 'yes'";
    document.head.append(script);
    return document.body.dataset.inlineScriptRan === "yes";
  });
  expect(ran).toBe(false);
  await app.close();
});

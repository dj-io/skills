import { chromium, expect, test } from "@playwright/test";
import lighthouse from "lighthouse";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

import { budgets } from "../budgets";

const PORT = 9333;

/** The pages Lighthouse scores. It refuses to score a page served with a 404 status, so the 404 is left to the accessibility tests. */
const audits = [{ path: "/", categories: ["performance", "accessibility", "best-practices", "seo"] }] as const;

for (const { path, categories } of audits)
  test(`Lighthouse scores ${path} within budget`, async ({ baseURL }) => {
    test.setTimeout(120_000);
    const browser = await chromium.launch({ channel: "chrome", args: [`--remote-debugging-port=${PORT}`] });
    try {
      const result = await lighthouse(
        `${baseURL}${path}`,
        { port: PORT, output: "json", logLevel: "error", onlyCategories: [...categories] },
        desktopConfig,
      );
      const scores = Object.fromEntries(categories.map((category) => [category, result!.lhr.categories[category].score]));
      const failed = Object.values(result!.lhr.audits)
        .filter((audit) => audit.score !== null && audit.score < 1 && audit.scoreDisplayMode === "binary")
        .map((audit) => audit.id);
      for (const category of categories)
        expect(scores[category], `${category} (failing audits: ${failed.join(", ") || "none"})`).toBeGreaterThanOrEqual(
          budgets.lighthouse[category],
        );
    } finally {
      await browser.close();
    }
  });

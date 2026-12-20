import { defineConfig } from "@playwright/test";

/**
 * End-to-end tests against the built app (`bun run test:e2e` builds it
 * first), launched by Playwright's Electron driver with a fresh profile each
 * time. One worker, so two launches never share a machine's attention.
 */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  reporter: "list",
});

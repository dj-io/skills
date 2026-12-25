import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { _electron as electron, type ElectronApplication, type Page } from "@playwright/test";

/** A running copy of the built app, its window, and the profile folder it keeps its data in. */
export type LaunchedApp = { app: ElectronApplication; window: Page; profile: string };

/**
 * Launches the built app (out/) the way it runs when installed: from
 * `app://`, not the dev server. Each launch gets a fresh profile, so its
 * database starts empty, unless given the profile of an earlier launch.
 * @param profile The folder an earlier launch kept its data in, to relaunch on that data.
 */
export async function launchApp(profile = mkdtempSync(join(tmpdir(), "e2e-profile-"))): Promise<LaunchedApp> {
  const env = { ...process.env };
  delete env.ELECTRON_RENDERER_URL;
  const app = await electron.launch({ args: [".", `--user-data-dir=${profile}`], env: env as Record<string, string> });
  const window = await app.firstWindow();
  await window.waitForLoadState("domcontentloaded");
  return { app, window, profile };
}

import { app } from "electron";
import electronUpdater from "electron-updater";

/** How often a running app checks for an update, in ms. */
const updatesConfig = { intervalMs: 4 * 60 * 60 * 1000 };

/**
 * Keeps the installed app current. It checks the release feed that
 * `publish:` in electron-builder.yml names, on launch and every few hours,
 * downloads an update in the background, tells the user it's ready, and
 * installs it when the app quits. Development has nothing installed to
 * update, so it checks only in a packaged app.
 */
export class Updates {
  /** Starts checking, when the app is packaged. */
  static check(): void {
    if (!app.isPackaged) return;
    Updates.checkNow();
    setInterval(() => Updates.checkNow(), updatesConfig.intervalMs);
  }

  /** One check. A failed one (offline, the feed down) is dropped: the next interval tries again. */
  private static checkNow(): void {
    electronUpdater.autoUpdater.checkForUpdatesAndNotify().catch(() => undefined);
  }
}

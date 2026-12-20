import { join } from "node:path";
import { app, BrowserWindow } from "electron";

import { Appearance } from "@desktop/main/appearance/Appearance";
import { Bridge } from "@desktop/main/bridge/Bridge";
import { Database } from "@desktop/main/database/Database";
import { Settings } from "@desktop/main/database/Settings";
import { AppProtocol } from "@desktop/main/window/AppProtocol";
import { MainWindow } from "@desktop/main/window/MainWindow";
__UPDATES_IMPORT__

/**
 * The desktop app as a whole, and the main process's composition root: it
 * builds the database, each feature and the bridge once, opens the window,
 * and closes the database on quit. One instance runs at a time; a second
 * launch brings the first one's window forward.
 */
export class DesktopApp {
  private database?: Database;

  /** Starts the app: claims the single instance, then builds everything once Electron is ready. */
  start(): void {
    AppProtocol.register();
    if (!app.requestSingleInstanceLock()) {
      app.quit();
      return;
    }
    app.on("second-instance", () => MainWindow.focus());
    app.on("window-all-closed", () => DesktopApp.quitOffMac());
    app.on("activate", () => DesktopApp.reopen());
    app.on("will-quit", () => this.database?.close());
    void app.whenReady().then(() => this.ready());
  }

  private async ready(): Promise<void> {
    AppProtocol.serve(join(import.meta.dirname, "../renderer"));
    this.database = Database.open(join(app.getPath("userData"), "app.db"));
    const settings = new Settings(this.database);
    new Bridge({ appearance: await Appearance.load(settings) }).serve();
    MainWindow.open();
    __UPDATES_START__
  }

  /** On macOS an app stays open with no windows, as its users expect; everywhere else closing the last window quits. */
  private static quitOffMac(): void {
    if (process.platform !== "darwin") app.quit();
  }

  /** On macOS, clicking the dock icon with no window open opens one. */
  private static reopen(): void {
    if (BrowserWindow.getAllWindows().length === 0) MainWindow.open();
  }
}

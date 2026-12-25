import { join } from "node:path";
import { BrowserWindow, shell } from "electron";

import { AppProtocol } from "@desktop/main/window/AppProtocol";

/** The window's size, in px, on first open and at its smallest. */
const windowConfig = { width: 1040, height: 720, minWidth: 640, minHeight: 480 };

/** Schemes a link may open outside the app, in the user's browser or mail client. */
const externalSchemes = new Set(["https:", "mailto:"]);

/**
 * The app's window, and the only place one is made, so every window gets the
 * same locked-down web preferences: a sandboxed renderer, isolated from the
 * preload, with no Node. It loads the renderer from Vite's dev server in
 * development and from `app://` otherwise. Links that would open a new window
 * or leave the page open in the user's browser instead.
 */
export class MainWindow {
  /** Opens a window on the renderer, shown once its first paint is ready. */
  static open(): BrowserWindow {
    const window = new BrowserWindow({
      ...windowConfig,
      show: false,
      webPreferences: {
        preload: join(import.meta.dirname, "../preload/preload.cjs"),
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
        webSecurity: true,
      },
    });
    window.once("ready-to-show", () => window.show());
    window.webContents.setWindowOpenHandler(({ url }) => MainWindow.openOutside(url));
    window.webContents.on("will-navigate", (event, url) => {
      event.preventDefault();
      MainWindow.openOutside(url);
    });
    void window.loadURL(MainWindow.pageUrl());
    return window;
  }

  /** Brings the app's window forward, restoring it if it was minimised. */
  static focus(): void {
    const [window] = BrowserWindow.getAllWindows();
    if (window?.isMinimized()) window.restore();
    window?.focus();
  }

  /** Whether `url` is a page of the app's own renderer: the only pages whose IPC the bridge answers. */
  static serves(url: string): boolean {
    return new URL(url).origin === new URL(MainWindow.pageUrl()).origin;
  }

  /** The renderer's page: Vite's dev server while developing (electron-vite sets the variable), the built renderer otherwise. */
  private static pageUrl(): string {
    return process.env.ELECTRON_RENDERER_URL ?? AppProtocol.url;
  }

  /** Opens a link in the user's browser or mail client when its scheme is one they handle; any other is dropped. */
  private static openOutside(url: string): { action: "deny" } {
    if (externalSchemes.has(new URL(url).protocol)) void shell.openExternal(url);
    return { action: "deny" };
  }
}

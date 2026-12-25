import { resolve } from "node:path";
import stylex from "@stylexswc/unplugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "electron-vite";

import { rsOptions } from "./stylex.config";

const contracts = resolve("packages/contracts/src");
const desktop = resolve("apps/desktop/src");

/**
 * The three builds, one per process. Main and the database process share a
 * build, the preload is CommonJS because a sandboxed preload can't be an ES
 * module, and the renderer is a minified Vite app rooted at apps/renderer. Each build
 * resolves only the aliases its process may import. `electron-vite dev
 * --watch` restarts the app when main changes, reloads the window when the
 * preload does, and hot-swaps renderer modules in place.
 */
export default defineConfig({
  main: {
    resolve: { alias: { "@contracts": contracts, "@desktop": desktop } },
    build: {
      rollupOptions: {
        input: {
          main: resolve(desktop, "main/main.ts"),
          databaseProcess: resolve(desktop, "main/database/databaseProcess.ts"),
        },
      },
    },
  },
  preload: {
    resolve: { alias: { "@contracts": contracts, "@desktop": desktop } },
    build: {
      rollupOptions: {
        input: { preload: resolve(desktop, "preload/preload.ts") },
        output: { format: "cjs" },
      },
    },
  },
  renderer: {
    root: "apps/renderer",
    resolve: { alias: { "@contracts": contracts, "@renderer": resolve("apps/renderer/src") } },
    build: { minify: true, rollupOptions: { input: { index: resolve("apps/renderer/index.html") } } },
    plugins: [stylex({ rsOptions, useCssPlaceholder: false }), react()],
  },
});

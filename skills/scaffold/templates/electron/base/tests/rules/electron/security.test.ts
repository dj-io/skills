import { expect, test } from "bun:test";

import { codeOf } from "../codeOf";
import { sourceFiles } from "../sourceFiles";

const MAIN_WINDOW = "apps/desktop/src/main/window/MainWindow.ts";
const DATABASE_PROCESS = "apps/desktop/src/main/database/databaseProcess.ts";
const mainFiles = sourceFiles.filter(({ path }) => codeOf(path)?.side === "desktop");

test("a window is made in one place, MainWindow, so every window gets the same locked-down preferences", () => {
  expect(mainFiles.filter(({ path, text }) => /new BrowserWindow\b/.test(text) && path !== MAIN_WINDOW).map(({ path }) => path)).toEqual([]);
});

test("the window's renderer is sandboxed, isolated from its preload, and has no Node", () => {
  const preferences = mainFiles.find(({ path }) => path === MAIN_WINDOW)?.text ?? "";
  expect(["sandbox: true", "contextIsolation: true", "nodeIntegration: false", "webSecurity: true"].filter((setting) => !preferences.includes(setting))).toEqual([]);
});

test("nothing loosens a renderer's security: no Node in a page, no web security off, no insecure content", () => {
  const loosened = /nodeIntegration(InWorker|InSubFrames)?: true|sandbox: false|contextIsolation: false|webSecurity: false|allowRunningInsecureContent|experimentalFeatures: true/;
  expect(mainFiles.filter(({ text }) => loosened.test(text)).map(({ path }) => path)).toEqual([]);
});

test("main's thread never blocks on I/O: synchronous calls (readFileSync, execSync) run only in the database's own process", () => {
  const offenders = mainFiles.filter(({ path, text }) => path !== DATABASE_PROCESS && /\b\w+Sync\s*\(/.test(text)).map(({ path }) => path);
  expect(offenders).toEqual([]);
});

test("links leave the app only through MainWindow, which opens https and mailto links and drops the rest", () => {
  expect(mainFiles.filter(({ path, text }) => /\bopenExternal\(/.test(text) && path !== MAIN_WINDOW).map(({ path }) => path)).toEqual([]);
});

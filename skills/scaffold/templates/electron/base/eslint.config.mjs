import stylex from "@stylexjs/eslint-plugin";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

/** Node's built-in modules, which only main may use. */
const nodeModules = ["node:*", "fs", "fs/*", "path", "os", "child_process", "net", "http", "https", "crypto", "stream", "url", "worker_threads"];

/**
 * Each process imports only what it may. The renderer draws views: no
 * Electron, no Node, nothing of main's. Main does the work: no UI libraries,
 * nothing of the renderer's. The contracts are what both share, so they
 * import neither.
 */
export default defineConfig([
  ...tseslint.configs.recommended,
  {
    files: ["apps/renderer/**/*.{ts,tsx}"],
    extends: [reactHooks.configs.flat.recommended],
    plugins: { "@stylexjs": stylex },
    rules: {
      "@stylexjs/valid-styles": "error",
      "@stylexjs/valid-shorthands": "error",
      "@stylexjs/no-unused": "error",
      "@stylexjs/enforce-extension": "error",
      "@stylexjs/no-legacy-contextual-styles": "error",
      "@stylexjs/no-lookahead-selectors": "error",
      "@stylexjs/no-conflicting-props": "error",
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["electron", "electron/*", "@desktop/*", ...nodeModules], message: "The renderer draws views only: ask main through a contract." }] },
      ],
    },
  },
  {
    files: ["apps/renderer/src/ui/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            { group: ["electron", "electron/*", "@desktop/*", "@contracts/*", ...nodeModules], message: "ui/ knows nothing about the app. Pass data in as props." },
            { regex: "^@renderer/(?!ui/)", message: "ui/ knows nothing about the app. Pass data in as props." },
          ],
        },
      ],
    },
  },
  {
    files: ["apps/desktop/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["react", "react-dom", "react/*", "react-dom/*", "zustand", "zustand/*", "@base-ui/*", "@stylexjs/*", "@renderer/*"], message: "Main does the work and draws nothing: views live in the renderer." }] },
      ],
    },
  },
  {
    files: ["packages/contracts/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["electron", "electron/*", "react", "react/*", "@desktop/*", "@renderer/*", ...nodeModules], message: "A contract is what both processes share: it imports neither." }] },
      ],
    },
  },
  globalIgnores(["out/**", "release/**", "test-results/**"]),
]);

import path from "node:path";

import type { StyleXOptions } from "@stylexswc/rs-compiler";

const rootDir = process.cwd();
const dev = process.env.NODE_ENV !== "production";

/**
 * The StyleX compiler's options, for the renderer's Vite build. Token files
 * are read through the `@renderer/` alias, so the compiler resolves it the
 * way Vite does; class names and `defineVars` hashes derive from each file's
 * path under the repo root.
 */
export const rsOptions: StyleXOptions = {
  dev,
  enableDevClassNames: dev,
  unstable_moduleResolution: { type: "commonJS", rootDir },
  aliases: { "@renderer/*": [path.join(rootDir, "apps/renderer/src", "*")] },
  treeshakeCompensation: true,
  propertyValidationMode: "throw",
};

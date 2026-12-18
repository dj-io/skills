import path from "node:path";

// Not `import.meta.dirname`: Turbopack bundles postcss.config.mjs and leaves it undefined.
// Next always runs from the project root, so cwd is the same for both compilers.
const rootDir = process.cwd();
const dev = process.env.NODE_ENV !== "production";

/**
 * One StyleX config, read by both compilers. Turbopack cannot run bundler
 * plugins, so StyleX compiles twice: the Turbopack loader rewrites
 * `stylex.create` calls into class names (next.config.ts), and the PostCSS
 * plugin re-compiles the same sources to extract the CSS (postcss.config.mjs).
 * Class names and `defineVars` hashes derive from these options and each
 * file's path under `rootDir`; if the compilers disagree, the JS references
 * classes the CSS never defined and styles silently disappear. Keep every
 * option here; never pass StyleX options inline in either config.
 *
 * @type {import('@stylexswc/rs-compiler').StyleXOptions}
 */
export const rsOptions = {
  dev,
  enableDevClassNames: dev,
  // Tokens are only ever read through `*.stylex.ts` modules.
  unstable_moduleResolution: { type: "commonJS", rootDir },
  aliases: { "@/*": [path.join(rootDir, "src", "*")] },
  // Keeps `defineVars` output when a token file is only imported for side effects.
  treeshakeCompensation: true,
  propertyValidationMode: "throw",
};

export const include = ["src/**/*.{ts,tsx}"];

import { include, rsOptions } from "./stylex.config.mjs";

// Replaces the `@stylex;` directive in src/ui/global/stylex.css with every
// rule the StyleX compiler finds under `include`.
const config = {
  plugins: {
    "@stylexswc/postcss-plugin": { include, rsOptions },
  },
};

export default config;

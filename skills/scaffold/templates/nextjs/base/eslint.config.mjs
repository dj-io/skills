import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import stylex from "@stylexjs/eslint-plugin";

const motionImports = [
  { name: "framer-motion", message: "Import from motion/react-m (or motion/react for hooks)." },
  {
    name: "motion/react",
    importNames: ["motion"],
    message: "LazyMotion is strict. Use `import * as m from \"motion/react-m\"`.",
  },
];

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { "@stylexjs": stylex },
    rules: {
      "@stylexjs/valid-styles": "error",
      "@stylexjs/valid-shorthands": "error",
      "@stylexjs/no-unused": "error",
      "@stylexjs/enforce-extension": "error",
      "@stylexjs/no-legacy-contextual-styles": "error",
      "@stylexjs/no-lookahead-selectors": "error",
      "@stylexjs/no-conflicting-props": "error",
      "no-restricted-imports": ["error", { paths: motionImports }],
    },
  },
  // Dependency direction: app -> feature modules -> ui. Never the reverse.
  {
    files: ["src/ui/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: motionImports,
          patterns: [
            {
              regex: "^@/(?!ui/)",
              message: "ui/ knows nothing about the site. Pass data in as props.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/**"],
    ignores: ["src/app/**", "src/ui/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: motionImports,
          patterns: [{ group: ["@/app/*"], message: "Feature modules never import routes." }],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;

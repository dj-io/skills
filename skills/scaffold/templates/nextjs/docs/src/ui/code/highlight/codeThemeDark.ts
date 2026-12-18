import type { ThemeRegistration } from "shiki";

/**
 * Syntax colors for code in the dark scheme. Shiki needs literal colors,
 * so these hex values are the one place raw colors live outside the tokens.
 * Light twin: code-theme-light.ts. CodeBlock picks one per color scheme.
 */
export const codeThemeDark: ThemeRegistration = {
  name: "site-dark",
  type: "dark",
  colors: {
    "editor.background": "#00000000",
    "editor.foreground": "#e4e0dc",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#6b6b73", fontStyle: "italic" },
    },
    {
      scope: ["string", "string.quoted", "punctuation.definition.string"],
      settings: { foreground: "#e59a7c" },
    },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.operator.new"],
      settings: { foreground: "#8d8d96" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call.generic"],
      settings: { foreground: "#f5f1ed" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.class", "support.type"],
      settings: { foreground: "#a9bad3" },
    },
    {
      scope: ["constant.numeric", "constant.language", "support.constant"],
      settings: { foreground: "#8fc2a6" },
    },
    {
      scope: ["variable.parameter", "meta.function.parameters", "entity.other.attribute-name"],
      settings: { foreground: "#c3bfbb" },
    },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator"],
      settings: { foreground: "#75757e" },
    },
  ],
};

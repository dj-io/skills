import type { ThemeRegistration } from "shiki";

/**
 * Syntax colors for code in the light scheme: purple keywords, warm strings,
 * green names on white. Shiki needs literal colors, so they live here.
 * Dark twin: code-theme-dark.ts. CodeBlock picks one per color scheme.
 */
export const codeThemeLight: ThemeRegistration = {
  name: "site-light",
  type: "light",
  colors: {
    "editor.background": "#00000000",
    "editor.foreground": "#3b3a40",
  },
  tokenColors: [
    {
      scope: ["comment", "punctuation.definition.comment"],
      settings: { foreground: "#9a9a9f", fontStyle: "italic" },
    },
    {
      scope: ["string", "string.quoted", "punctuation.definition.string"],
      settings: { foreground: "#c2541b" },
    },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.operator.new"],
      settings: { foreground: "#7c3aed" },
    },
    {
      scope: ["entity.name.function", "support.function", "meta.function-call.generic"],
      settings: { foreground: "#11714f" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.class", "support.type"],
      settings: { foreground: "#11714f" },
    },
    {
      scope: ["constant.numeric", "constant.language", "support.constant", "variable.other.constant"],
      settings: { foreground: "#11714f" },
    },
    {
      scope: ["variable.parameter", "meta.function.parameters", "entity.other.attribute-name"],
      settings: { foreground: "#3b3a40" },
    },
    {
      scope: ["punctuation", "meta.brace", "keyword.operator"],
      settings: { foreground: "#8e8d93" },
    },
  ],
};

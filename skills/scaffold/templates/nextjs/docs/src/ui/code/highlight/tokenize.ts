import "server-only";

import { createHighlighter, createJavaScriptRegexEngine } from "shiki";

import { codeThemeDark } from "@/ui/code/highlight/codeThemeDark";
import { codeThemeLight } from "@/ui/code/highlight/codeThemeLight";

const codeLanguages = ["python", "typescript", "bash", "json"] as const;
/** A language code is highlighted as; `text` is shown as written, as a tool's output is. */
export type CodeLanguage = (typeof codeLanguages)[number] | "text";

/** One highlighted run of text, with its color in each scheme. */
export type CodeToken = { content: string; offset: number; light: string; dark: string; italic: boolean };

const ITALIC = 1;

/** One highlighter per server process. The JS regex engine avoids loading WASM. */
const highlighter = createHighlighter({
  themes: [codeThemeLight, codeThemeDark],
  langs: [...codeLanguages],
  engine: createJavaScriptRegexEngine(),
});

/**
 * Highlighting is a pure function of (code, lang), so it is cached and runs once
 * at build. Caching is also required: Shiki reads the clock internally, which
 * Cache Components rejects during prerender outside a cached scope.
 */
export async function tokenize(code: string, lang: CodeLanguage): Promise<CodeToken[][]> {
  "use cache";
  const shiki = await highlighter;
  const lines = shiki.codeToTokensWithThemes(code.trim(), {
    lang,
    themes: { light: codeThemeLight, dark: codeThemeDark },
  });
  return lines.map((line) =>
    line.map(({ content, offset, variants }) => ({
      content,
      offset,
      light: variants.light.color ?? "inherit",
      dark: variants.dark.color ?? "inherit",
      italic: ((variants.light.fontStyle ?? 0) & ITALIC) !== 0,
    })),
  );
}

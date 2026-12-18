import "server-only";

import { siPython, siTypescript } from "simple-icons";

import type { CodeLanguage } from "@/ui/code/highlight/tokenize";

/** Each language's logo as an SVG path on a 24-unit square; a shell has none. */
const marks: Partial<Record<CodeLanguage, string>> = { python: siPython.path, typescript: siTypescript.path };

/** A code language's logo, in the ink around it, for the tab that picks the language. Draws nothing for a language without one. */
export function LanguageMark({ lang }: { lang: CodeLanguage }) {
  const mark = marks[lang];
  if (!mark) return null;
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden>
      <path d={mark} fill="currentColor" />
    </svg>
  );
}

import type { Tokens } from "marked";

import { type SdkLanguage, sdkLanguages } from "@/docs/md/sdkLanguages";
import type { CodeLanguage } from "@/ui/code/highlight/tokenize";

/**
 * One sample in a code group: its highlighting language, its tab's label, its
 * code, and the SDK language it's for, if any (a Python sample is for Python;
 * `bash Python for=python` is a shell command for Python's install).
 */
export type CodeSample = { lang: CodeLanguage; label: string; code: string; sdkLanguage?: SdkLanguage };

/** The languages a code block may use, by the first word of its info string, with the tab label and SDK language each gets by default: each SDK's, then the shell, JSON and plain text. */
const codeLanguages: Readonly<Record<string, { lang: CodeLanguage; label: string; sdkLanguage?: SdkLanguage }>> = {
  ...Object.fromEntries(sdkLanguages.map(({ id, label, lang }) => [id, { lang, label, sdkLanguage: id }])),
  bash: { lang: "bash", label: "Bash" },
  json: { lang: "json", label: "JSON" },
  text: { lang: "text", label: "Text" },
};

/** The word in an info string that marks a sample as for one SDK language: `for=python`. */
const FOR = "for=";

/**
 * A fenced code block as one sample, from its info string: the language
 * first, then an optional tab label (```bash uv), and `for=python` to mark it
 * as for one SDK language, so it follows the reader's pick. An unknown
 * language or SDK throws, so a typo fails the build rather than the page.
 */
export function codeSample(token: Tokens.Code): CodeSample {
  const [name = "", ...words] = (token.lang ?? "").split(/\s+/);
  const language = codeLanguages[name];
  if (!language) throw new Error(`Docs code blocks are ${Object.keys(codeLanguages).join(", ")}; got "${name}".`);
  const marked = words.find((word) => word.startsWith(FOR))?.slice(FOR.length);
  const sdk = sdkLanguages.find(({ id }) => id === marked)?.id;
  if (marked !== undefined && !sdk) throw new Error(`"${FOR}" names an SDK language (${sdkLanguages.map(({ id }) => id).join(", ")}); got "${marked}".`);
  const label = words.filter((word) => !word.startsWith(FOR)).join(" ");
  return { lang: language.lang, label: label || language.label, code: token.text, sdkLanguage: sdk ?? language.sdkLanguage };
}

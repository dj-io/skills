import type { CodeLanguage } from "@/ui/code/highlight/tokenize";

/** A language the docs' code samples are written in. */
export type SdkLanguage = "python" | "typescript";

/**
 * The languages the docs' samples are written in, in the order every code
 * tab shows them: each with its tab's label and the language its code is
 * highlighted as. The reader picks one, and every code card follows.
 */
export const sdkLanguages: ReadonlyArray<{ id: SdkLanguage; label: string; lang: CodeLanguage }> = [
  { id: "python", label: "Python", lang: "python" },
  { id: "typescript", label: "TypeScript", lang: "typescript" },
];

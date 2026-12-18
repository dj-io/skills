import { use } from "react";

import { CodeLanguageContext, type CodeLanguageState } from "@/docs/md/primitives/CodeGroup/codeLanguage/CodeLanguageContext";

/** The docs' shared code language. Throws outside a `CodeLanguageProvider`. */
export function useCodeLanguage(): CodeLanguageState {
  const state = use(CodeLanguageContext);
  if (!state) throw new Error("Code groups render inside <CodeLanguageProvider>.");
  return state;
}

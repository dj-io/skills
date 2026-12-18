import { createContext } from "react";

import type { SdkLanguage } from "@/docs/md/sdkLanguages";

/** The reader's pick, shared by every code card in the docs: their SDK language, the tab last picked within each (`uv` or `pip`), and how to change both. */
export type CodeLanguageState = {
  language: SdkLanguage;
  picks: Partial<Record<SdkLanguage, string>>;
  choose: (language: SdkLanguage, label: string) => void;
};

/** The docs' shared code language, or null outside a `CodeLanguageProvider`. */
export const CodeLanguageContext = createContext<CodeLanguageState | null>(null);

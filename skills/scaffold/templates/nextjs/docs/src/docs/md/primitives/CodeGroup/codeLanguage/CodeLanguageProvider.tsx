"use client";

import { type ReactNode, useMemo, useState } from "react";

import { CodeLanguageContext } from "@/docs/md/primitives/CodeGroup/codeLanguage/CodeLanguageContext";
import type { SdkLanguage } from "@/docs/md/sdkLanguages";

/**
 * Holds the reader's SDK language for every code card below it: pick
 * TypeScript in one card and the rest follow, installs included. In the docs
 * layout, so the pick carries from page to page.
 */
export function CodeLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SdkLanguage>("python");
  const [picks, setPicks] = useState<Partial<Record<SdkLanguage, string>>>({});
  const state = useMemo(
    () => ({
      language,
      picks,
      choose: (next: SdkLanguage, label: string) => {
        setLanguage(next);
        setPicks((current) => ({ ...current, [next]: label }));
      },
    }),
    [language, picks],
  );
  return <CodeLanguageContext value={state}>{children}</CodeLanguageContext>;
}

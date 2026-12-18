"use client";

import { type ReactNode, useState } from "react";

import { useCodeLanguage } from "@/docs/md/primitives/CodeGroup/codeLanguage/useCodeLanguage";
import type { SdkLanguage } from "@/docs/md/sdkLanguages";
import { Tabs } from "@/ui/Tabs/Tabs";

/** A tab of a code group: its value, its label, and the SDK language its sample is for, if any. */
export type CodeGroupOption = { value: string; label: string; sdkLanguage?: SdkLanguage };

/**
 * The selection for one code group's tabs. Where the group has samples for the
 * reader's SDK language it shows one of them (the tab last picked in that
 * language, or its first), and picking such a tab moves every group on the page;
 * a group with none (shell commands alone) keeps its own selection.
 */
export function CodeGroupTabs({ options, children }: { options: ReadonlyArray<CodeGroupOption>; children: ReactNode }) {
  const { language, picks, choose } = useCodeLanguage();
  const [own, setOwn] = useState(options[0].value);
  const forLanguage = options.filter((option) => option.sdkLanguage === language);
  const shared = forLanguage.find((option) => option.label === picks[language]) ?? forLanguage[0];
  const select = (value: string) => {
    const option = options.find((candidate) => candidate.value === value);
    if (option?.sdkLanguage) choose(option.sdkLanguage, option.label);
    else setOwn(value);
  };
  return (
    <Tabs defaultValue={options[0].value} value={shared?.value ?? own} onSelect={select}>
      {children}
    </Tabs>
  );
}

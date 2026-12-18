import { codeFence } from "@/docs/md/snippets/fences/codeFence";
import { type SdkLanguage, sdkLanguages } from "@/docs/md/sdkLanguages";

/** Code written once per SDK language, as one code group's fences, in the order every code tab shows them. */
export function sdkFences(code: Readonly<Record<SdkLanguage, string>>): string {
  return sdkLanguages.map((language) => codeFence(language.id, code[language.id])).join("\n");
}

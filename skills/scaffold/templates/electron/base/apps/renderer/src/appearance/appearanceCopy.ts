import type { Theme } from "@contracts/appearance/appearanceContract";

/** The words the appearance settings say. */
export const appearanceCopy = {
  title: "Appearance",
  themeLabel: "Theme",
  themeHint: "System follows your computer's light or dark mode.",
  themes: [
    { value: "system", label: "System" },
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
  ] satisfies ReadonlyArray<{ value: Theme; label: string }>,
};

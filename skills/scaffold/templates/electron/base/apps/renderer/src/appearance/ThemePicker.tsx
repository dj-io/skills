import { appearanceCopy } from "@renderer/appearance/appearanceCopy";
import { mirrors } from "@renderer/bridge/mirrors";
import { useMirror } from "@renderer/bridge/useMirror";
import { SegmentedControl } from "@renderer/ui/SegmentedControl/SegmentedControl";

/** Picks the theme: main keeps it and applies it, and the mirror redraws the choice. */
export function ThemePicker() {
  const theme = useMirror(mirrors.appearance, (state) => state.theme);
  return <SegmentedControl label={appearanceCopy.themeLabel} value={theme} options={appearanceCopy.themes} onChange={(next) => void mirrors.appearance.calls.setTheme(next)} />;
}

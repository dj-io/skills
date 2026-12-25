import { nativeTheme } from "electron";
import type { z } from "zod";

import { appearanceContract, type Theme } from "@contracts/appearance/appearanceContract";
import type { Feature } from "@desktop/main/bridge/Feature";
import { StateCell } from "@desktop/main/bridge/StateCell";
import type { Settings } from "@desktop/main/database/Settings";

/** The settings key the theme is kept under. */
const THEME_KEY = "appearance.theme";

/**
 * The app's look: the theme the user picked, kept in settings and applied
 * through the OS theme, so the renderer's light and dark tokens follow it in
 * every window.
 */
export class Appearance implements Feature<typeof appearanceContract> {
  /** The theme every window is drawn in. */
  readonly state: StateCell<z.output<typeof appearanceContract.state>>;

  private constructor(
    private readonly settings: Settings,
    theme: Theme,
  ) {
    this.state = new StateCell({ theme });
    nativeTheme.themeSource = theme;
  }

  /** Reads the kept theme, or follows the OS when none is kept, and applies it. */
  static async load(settings: Settings): Promise<Appearance> {
    const kept = await settings.get(THEME_KEY);
    return new Appearance(settings, appearanceContract.calls.setTheme.input.catch("system").parse(kept));
  }

  /** Draws every window in `theme` from now on, and keeps it for the next launch. */
  async setTheme(theme: Theme): Promise<void> {
    await this.settings.set(THEME_KEY, theme);
    nativeTheme.themeSource = theme;
    this.state.set({ theme });
  }
}

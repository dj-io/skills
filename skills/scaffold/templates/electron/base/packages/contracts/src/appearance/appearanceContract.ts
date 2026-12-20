import { z } from "zod";

import { contract } from "@contracts/bridge/contract";

/** The theme every window is drawn in: the OS's, or always light or dark. */
const theme = z.enum(["system", "light", "dark"]);

/** A theme the app can be drawn in. */
export type Theme = z.output<typeof theme>;

/** The app's look: the theme the user picked, kept between launches. */
export const appearanceContract = contract({
  name: "appearance",
  state: z.object({ theme }),
  calls: {
    setTheme: { input: theme, output: z.void() },
  },
});

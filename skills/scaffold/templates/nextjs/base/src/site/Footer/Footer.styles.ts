import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The brand above the legal line on a phone; side by side once there is room. */
export const styles = stylex.create({
  top: {
    display: "grid",
    gap: space.xxl,
    alignItems: "end",
    gridTemplateColumns: { default: "1fr", [media.md]: "minmax(0, 1fr) auto" },
  },
});

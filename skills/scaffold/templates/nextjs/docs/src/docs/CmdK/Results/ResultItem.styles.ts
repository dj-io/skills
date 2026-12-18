import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";

/** A result's snippet (on a phone only, where no preview sits beside the list), and where it sits, held to the right once there's room for it. */
export const styles = stylex.create({
  snippet: { display: { default: "-webkit-box", [media.md]: "none" } },
  place: { display: { default: "none", [media.sm]: "block" }, flexShrink: 1, maxWidth: "45%" },
});

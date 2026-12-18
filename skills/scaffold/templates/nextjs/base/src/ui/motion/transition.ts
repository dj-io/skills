import type { Transition } from "motion/react";

/**
 * JS twins of src/ui/tokens/motion.stylex.ts. Motion needs numbers, not CSS
 * variables, so the curves live here too. Change both together.
 */
export const transition = {
  enter: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  exit: { duration: 0.24, ease: [0.7, 0, 0.84, 0] },
  spring: { type: "spring", stiffness: 380, damping: 32, mass: 0.8 },
  /** Popping into view: quick, with a small bounce. */
  pop: { type: "spring", stiffness: 520, damping: 22, mass: 0.6 },
  /** Something travelling a path end to end. JS only: no CSS transition uses it. */
  travel: { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
} as const satisfies Record<string, Transition>;

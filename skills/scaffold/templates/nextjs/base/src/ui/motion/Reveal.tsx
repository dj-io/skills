"use client";

import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { transition } from "@/ui/motion/transition";

type RevealProps = {
  children: ReactNode;
  /** Seconds before the element starts moving once in view. */
  delay?: number;
  /** Distance in px the element travels up while fading in. */
  offset?: number;
  xstyle?: stylex.StyleXStyles;
};

/**
 * Fades and lifts its children the first time they scroll into view.
 * The only client boundary is this wrapper; children can stay Server Components.
 */
export function Reveal({ children, delay = 0, offset = 16, xstyle }: RevealProps) {
  return (
    <m.div
      {...stylex.props(xstyle)}
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ ...transition.enter, delay }}
    >
      {children}
    </m.div>
  );
}

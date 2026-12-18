"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";

import { transition } from "@/ui/motion/transition";

const loadFeatures = () => import("@/ui/motion/motionFeatures").then((module) => module.default);

/**
 * `strict` makes `motion.*` throw, so every animated element uses `m.*` from
 * `motion/react-m` and the full bundle never sneaks back in.
 * `reducedMotion="user"` honors the OS setting for transform/layout animations.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={transition.enter}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

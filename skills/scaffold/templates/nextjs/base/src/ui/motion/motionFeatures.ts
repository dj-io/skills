import { domAnimation } from "motion/react";

/**
 * Split point for LazyMotion: loaded after hydration, so the ~15kb animation
 * engine never blocks first paint. Swap to `domMax` only if layout animations
 * or drag are needed.
 */
export default domAnimation;

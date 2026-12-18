import type { ComponentProps, ElementType } from "react";
import type { StyleXStyles } from "@stylexjs/stylex";

/**
 * Props for a primitive that renders as element `E`.
 *
 * - `Own` is the primitive's variant API; it wins over native props of the same name.
 * - `className` and `style` are removed: StyleX is the only styling channel, so
 *   `xstyle` merges deterministically (last style wins, no specificity fights).
 * - `ref` and event types follow `E`, so `<Stack as="ul" ref={...}>` is typed for <ul>.
 */
export type PrimitiveProps<E extends ElementType, Own = object> = Own & {
  as?: E;
  xstyle?: StyleXStyles;
} & Omit<ComponentProps<E>, keyof Own | "as" | "className" | "style">;

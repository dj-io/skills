import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/ui/primitives/Link/Link";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration, easing } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type Variant = {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
  /** Icon placed after the label. */
  trailing?: ReactNode;
  /** Spans the whole width of its container, as a card's one action does. */
  block?: boolean;
  xstyle?: stylex.StyleXStyles;
};

type LinkButtonProps = Variant &
  Omit<ComponentProps<typeof Link>, "className" | "style"> & { href: string };

type NativeButtonProps = Variant &
  Omit<ComponentProps<"button">, "className" | "style"> & { href?: never };

type ButtonProps = LinkButtonProps | NativeButtonProps;

/** Pill action. Renders a Next.js link when given `href`, otherwise a <button>. */
export function Button({
  variant = "primary",
  size = "md",
  trailing,
  block = false,
  xstyle,
  children,
  ...props
}: ButtonProps) {
  const style = stylex.props(styles.root, sizeStyles[size], variantStyles[variant], block && styles.block, xstyle);
  const content = (
    <>
      {children}
      {trailing}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link {...(props as LinkButtonProps)} {...style}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" {...(props as NativeButtonProps)} {...style}>
      {content}
    </button>
  );
}

const styles = stylex.create({
  block: { width: "100%" },
  root: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.pill,
    fontFamily: fontFamily.sans,
    fontWeight: fontWeight.medium,
    whiteSpace: "nowrap",
    cursor: "pointer",
    transitionProperty: "background-color, border-color, color, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: easing.standard,
    transform: { default: null, ":active": "scale(0.98)" },
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
});

const sizeStyles = stylex.create({
  sm: { height: 32, paddingInline: space.md, fontSize: fontSize.sm },
  md: { height: 40, paddingInline: space.lg, fontSize: fontSize.md },
});

const variantStyles = stylex.create({
  primary: {
    backgroundColor: color.inverse,
    borderColor: color.inverse,
    color: color.inverseInk,
    opacity: { default: 1, ":hover": 0.88 },
  },
  secondary: {
    backgroundColor: { default: color.surfaceRaised, ":hover": color.surface },
    borderColor: color.line,
    color: color.ink,
  },
  ghost: {
    backgroundColor: { default: "transparent", ":hover": color.surfaceRaised },
    borderColor: "transparent",
    color: { default: color.inkMuted, ":hover": color.ink },
  },
  accent: {
    backgroundColor: color.accent,
    borderColor: color.accent,
    color: color.accentInk,
    opacity: { default: 1, ":hover": 0.9 },
  },
});

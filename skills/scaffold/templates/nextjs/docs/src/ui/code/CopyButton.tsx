"use client";

import { type ReactNode, useEffect, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { Check, Copy } from "lucide-react";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

const RESET_MS = 1600;

type CopyButtonProps = {
  text: string;
  /** What it copies, read out; the visible words when there are none. */
  label?: string;
  /** Words shown beside the icon, as for "Copy for LLM"; leave out for an icon alone. */
  children?: ReactNode;
};

/** Copies `text` and confirms with a check for a moment. */
export function CopyButton({ text, label = "Copy code", children }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), RESET_MS);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(text.trim());
    setCopied(true);
  };

  return (
    <button
      type="button"
      aria-label={children ? undefined : copied ? "Copied" : label}
      onClick={copy}
      {...stylex.props(styles.root, children !== undefined && styles.labelled)}
    >
      {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
      {children}
    </button>
  );
}

const styles = stylex.create({
  root: {
    display: "grid",
    placeItems: "center",
    width: 28,
    height: 28,
    borderRadius: radius.sm,
    color: { default: color.inkMuted, ":hover": color.ink },
    backgroundColor: { default: "transparent", ":hover": color.surfaceRaised },
    transitionProperty: "background-color, color",
    transitionDuration: duration.fast,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
  labelled: {
    display: "inline-flex",
    alignItems: "center",
    gap: space.xxs,
    width: "auto",
    paddingInline: space.xs,
    fontSize: fontSize.sm,
  },
});

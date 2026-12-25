import type { ComponentProps } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@renderer/ui/tokens/color.stylex";
import { layer } from "@renderer/ui/tokens/layer.stylex";
import { media } from "@renderer/ui/tokens/media.stylex";
import { radius as radii } from "@renderer/ui/tokens/radius.stylex";
import { shadow as shadows } from "@renderer/ui/tokens/shadow.stylex";
import { space } from "@renderer/ui/tokens/space.stylex";

import { spaceStyle, type SpaceStyle } from "@renderer/ui/primitives/Box/spaceStyle";
import type { PrimitiveProps } from "@renderer/ui/primitives/PrimitiveProps";

/** Elements a box may render as. */
export type BoxElement = "div" | "span" | "p" | "button" | "h1" | "h2" | "h3" | "h4" | "section" | "article" | "header" | "footer" | "nav" | "main" | "aside" | "ul" | "ol" | "li" | "dl" | "dt" | "dd" | "figure" | "blockquote" | "code" | "pre" | "kbd" | "mark" | "strong" | "em" | "small" | "time" | "label" | "table" | "thead" | "tbody" | "tr" | "th" | "td";

/** A length in pixels, a measure in characters (`"44ch"`), or `full` for the whole of its container. */
type Length = number | "full" | `${number}ch`;

/** How a box is spaced, filled, edged, sized and placed: every variant draws on the tokens. */
export type BoxStyle = SpaceStyle & {
  /** Pushes the box to the far end of its row (`end`), or everything after it there (`start`). */
  push?: keyof typeof push;
  radius?: keyof typeof radius;
  fill?: keyof typeof fill;
  border?: keyof typeof border;
  ruled?: keyof typeof ruled;
  /** `fill` lays it over the whole of its positioned parent; `sticky` keeps it at the top of the screen, over what scrolls beneath, as the header is. */
  position?: keyof typeof position;
  overflow?: keyof typeof overflow;
  /** Draws a list's markers, which the reset takes off. */
  markers?: keyof typeof markers;
  shadow?: keyof typeof shadow;
  /** Whether it takes the pointer: `auto` for copy laid over a figure that otherwise lets the pointer through. */
  pointer?: keyof typeof pointer;
  /** Takes the room left in its row (and may shrink past its content). */
  grow?: boolean;
  /** Keeps its size in a row that runs short of room. */
  fixed?: boolean;
  width?: Length;
  height?: Length;
  minHeight?: Length;
  maxWidth?: Length;
};

/** A box's styles, in a fixed order, so the caller's `xstyle` after them still wins. */
function boxStyle(style: BoxStyle): stylex.StyleXStyles {
  const cssLength = (length: Length) => (length === "full" ? "100%" : typeof length === "number" ? `${length}px` : length);
  return [
    spaceStyle(style),
    style.push && push[style.push],
    style.radius && radius[style.radius],
    style.fill && fill[style.fill],
    style.border && border[style.border],
    style.ruled && ruled[style.ruled],
    style.position && position[style.position],
    style.overflow && overflow[style.overflow],
    style.markers && markers[style.markers],
    style.shadow && shadow[style.shadow],
    style.pointer && pointer[style.pointer],
    style.grow && flex.grow,
    style.fixed && flex.fixed,
    style.width !== undefined && size.width(cssLength(style.width)),
    style.height !== undefined && size.height(cssLength(style.height)),
    style.minHeight !== undefined && size.minHeight(cssLength(style.minHeight)),
    style.maxWidth !== undefined && size.maxWidth(cssLength(style.maxWidth)),
  ];
}

/** A box's props: its element, its style variants, and that element's own props. */
export type BoxProps<E extends BoxElement> = PrimitiveProps<E, BoxStyle>;

/** Splits a primitive's props into its box style and everything it passes to the element. */
function splitBoxStyle<P extends BoxStyle>(props: P): { style: BoxStyle; rest: Omit<P, keyof BoxStyle> } {
  const style: Record<string, unknown> = {};
  const rest: Record<string, unknown> = { ...props };
  for (const key of STYLE_KEYS) {
    if (key in rest) style[key] = rest[key];
    delete rest[key];
  }
  return { style: style as BoxStyle, rest: rest as Omit<P, keyof BoxStyle> };
}

/** The base of every primitive: any element, spaced, filled, edged, sized and placed by variant props. */
export function Box<E extends BoxElement = "div">({ as, xstyle, ...props }: BoxProps<E>) {
  const { style, rest } = splitBoxStyle(props);
  // Public props are typed for `E`. JSX cannot check a union tag, so the body treats it as a div.
  const Element = (as ?? "div") as "div";
  return <Element {...(rest as ComponentProps<"div">)} {...stylex.props(boxStyle(style), xstyle)} />;
}

const STYLE_KEYS = ["padding", "paddingInline", "paddingBlock", "paddingStart", "paddingEnd", "paddingTop", "paddingBottom", "marginTop", "marginBottom", "push", "radius", "fill", "border", "ruled", "position", "overflow", "markers", "shadow", "pointer", "grow", "fixed", "width", "height", "minHeight", "maxWidth"] as const;

const push = stylex.create({
  start: { marginInlineEnd: "auto" },
  end: { marginInlineStart: "auto" },
});

const radius = stylex.create({
  none: { borderRadius: radii.none },
  sm: { borderRadius: radii.sm },
  md: { borderRadius: radii.md },
  lg: { borderRadius: radii.lg },
  xl: { borderRadius: radii.xl },
  pill: { borderRadius: radii.pill },
});

/** A background and the ink that reads on it, so text inside needs no tone of its own. Washes tint the background only. */
const fill = stylex.create({
  canvas: { backgroundColor: color.canvas, color: color.ink },
  surface: { backgroundColor: color.surface, color: color.ink },
  raised: { backgroundColor: color.surfaceRaised, color: color.ink },
  accentWash: { backgroundColor: color.accentSoft },
  negativeWash: { backgroundColor: color.negativeSoft },
  cautionWash: { backgroundColor: color.cautionSoft, color: color.ink },
  inverse: { backgroundColor: color.inverse, color: color.inverseInk },
  accent: { backgroundColor: color.accent, color: color.accentInk },
  accentSoft: { backgroundColor: color.accentSoft, color: color.accent },
  neutral: { backgroundColor: color.surfaceRaised, color: color.inkMuted },
  /** The canvas, frosted over what scrolls beneath it, as a sticky bar is. */
  frosted: {
    backgroundColor: `color-mix(in oklch, ${color.canvas} 78%, transparent)`,
    backdropFilter: "blur(14px) saturate(140%)",
    color: color.ink,
  },
});

const border = stylex.create({
  line: { borderWidth: 1, borderStyle: "solid", borderColor: color.line },
  strong: { borderWidth: 1, borderStyle: "solid", borderColor: color.lineStrong },
});

/** A hairline rule along one or both of the box's edges. */
const ruled = stylex.create({
  top: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
  bottom: { borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: color.line },
  block: { borderBlockWidth: 1, borderBlockStyle: "solid", borderBlockColor: color.line },
  /** A rail either side, once the screen is wide enough for the page's column to stop short of its edges. */
  rails: { borderInlineWidth: { default: 0, [media.lg]: 1 }, borderInlineStyle: "solid", borderInlineColor: color.line },
});

const position = stylex.create({
  relative: { position: "relative" },
  absolute: { position: "absolute" },
  fill: { position: "absolute", inset: 0 },
  sticky: { position: "sticky", top: 0, zIndex: layer.header },
});

const overflow = stylex.create({
  hidden: { overflow: "hidden" },
  clip: { overflow: "clip" },
  /** Scrolls on its own, with a thin bar, when it runs longer than its box. */
  scroll: { overflowY: "auto", scrollbarWidth: "thin" },
});

const markers = stylex.create({
  numbered: { listStyleType: "decimal", paddingInlineStart: space.lg },
  bulleted: { listStyleType: "disc", paddingInlineStart: space.lg },
});

const shadow = stylex.create({
  card: { boxShadow: shadows.card },
  float: { boxShadow: shadows.float },
});

const pointer = stylex.create({
  auto: { pointerEvents: "auto" },
  none: { pointerEvents: "none" },
});

const flex = stylex.create({
  grow: { flexGrow: 1, minWidth: 0 },
  fixed: { flexShrink: 0 },
});

/** Sizes a design gives as plain pixels, such as a mock table's columns: set per box. */
const size = stylex.create({
  width: (value: string) => ({ width: value }),
  height: (value: string) => ({ height: value }),
  minHeight: (value: string) => ({ minHeight: value }),
  maxWidth: (value: string) => ({ maxWidth: value }),
});

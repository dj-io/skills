import * as stylex from "@stylexjs/stylex";

import { media } from "@renderer/ui/tokens/media.stylex";
import { space } from "@renderer/ui/tokens/space.stylex";

/** How a box is spaced: its padding on each side, and the margin above and below it, each a step of the space scale. */
export type SpaceStyle = {
  padding?: keyof typeof padding;
  paddingInline?: keyof typeof paddingInline;
  paddingBlock?: keyof typeof paddingBlock;
  paddingStart?: keyof typeof paddingStart;
  paddingEnd?: keyof typeof paddingEnd;
  paddingTop?: keyof typeof paddingTop;
  paddingBottom?: keyof typeof paddingBottom;
  marginTop?: keyof typeof marginTop;
  marginBottom?: keyof typeof marginBottom;
};

/** A box's spacing styles, padding before margin, each side after the whole so the more specific wins. */
export function spaceStyle(style: SpaceStyle): stylex.StyleXStyles {
  return [
    style.padding && padding[style.padding],
    style.paddingInline && paddingInline[style.paddingInline],
    style.paddingBlock && paddingBlock[style.paddingBlock],
    style.paddingStart && paddingStart[style.paddingStart],
    style.paddingEnd && paddingEnd[style.paddingEnd],
    style.paddingTop && paddingTop[style.paddingTop],
    style.paddingBottom && paddingBottom[style.paddingBottom],
    style.marginTop && marginTop[style.marginTop],
    style.marginBottom && marginBottom[style.marginBottom],
  ];
}

const padding = stylex.create({
  none: { padding: space.none },
  xxs: { padding: space.xxs },
  xs: { padding: space.xs },
  sm: { padding: space.sm },
  md: { padding: space.md },
  lg: { padding: space.lg },
  xl: { padding: space.xl },
  xxl: { padding: space.xxl },
  xxxl: { padding: space.xxxl },
});

const paddingInline = stylex.create({
  none: { paddingInline: space.none },
  xxs: { paddingInline: space.xxs },
  xs: { paddingInline: space.xs },
  sm: { paddingInline: space.sm },
  md: { paddingInline: space.md },
  lg: { paddingInline: space.lg },
  xl: { paddingInline: space.xl },
  xxl: { paddingInline: space.xxl },
  xxxl: { paddingInline: space.xxxl },
});

const paddingBlock = stylex.create({
  /** The room above and below a page's content: `xl` on a phone, `xxl` once there's room. */
  page: { paddingBlock: { default: space.xl, [media.md]: space.xxl } },
  none: { paddingBlock: space.none },
  xxs: { paddingBlock: space.xxs },
  xs: { paddingBlock: space.xs },
  sm: { paddingBlock: space.sm },
  md: { paddingBlock: space.md },
  lg: { paddingBlock: space.lg },
  xl: { paddingBlock: space.xl },
  xxl: { paddingBlock: space.xxl },
  xxxl: { paddingBlock: space.xxxl },
});

const paddingStart = stylex.create({
  none: { paddingInlineStart: space.none },
  xxs: { paddingInlineStart: space.xxs },
  xs: { paddingInlineStart: space.xs },
  sm: { paddingInlineStart: space.sm },
  md: { paddingInlineStart: space.md },
  lg: { paddingInlineStart: space.lg },
  xl: { paddingInlineStart: space.xl },
  xxl: { paddingInlineStart: space.xxl },
  xxxl: { paddingInlineStart: space.xxxl },
});

const paddingEnd = stylex.create({
  none: { paddingInlineEnd: space.none },
  xxs: { paddingInlineEnd: space.xxs },
  xs: { paddingInlineEnd: space.xs },
  sm: { paddingInlineEnd: space.sm },
  md: { paddingInlineEnd: space.md },
  lg: { paddingInlineEnd: space.lg },
  xl: { paddingInlineEnd: space.xl },
  xxl: { paddingInlineEnd: space.xxl },
  xxxl: { paddingInlineEnd: space.xxxl },
});

const paddingTop = stylex.create({
  none: { paddingTop: space.none },
  xxs: { paddingTop: space.xxs },
  xs: { paddingTop: space.xs },
  sm: { paddingTop: space.sm },
  md: { paddingTop: space.md },
  lg: { paddingTop: space.lg },
  xl: { paddingTop: space.xl },
  xxl: { paddingTop: space.xxl },
  xxxl: { paddingTop: space.xxxl },
});

const paddingBottom = stylex.create({
  none: { paddingBottom: space.none },
  xxs: { paddingBottom: space.xxs },
  xs: { paddingBottom: space.xs },
  sm: { paddingBottom: space.sm },
  md: { paddingBottom: space.md },
  lg: { paddingBottom: space.lg },
  xl: { paddingBottom: space.xl },
  xxl: { paddingBottom: space.xxl },
  xxxl: { paddingBottom: space.xxxl },
});

const marginTop = stylex.create({
  none: { marginTop: space.none },
  xxs: { marginTop: space.xxs },
  xs: { marginTop: space.xs },
  sm: { marginTop: space.sm },
  md: { marginTop: space.md },
  lg: { marginTop: space.lg },
  xl: { marginTop: space.xl },
  xxl: { marginTop: space.xxl },
  xxxl: { marginTop: space.xxxl },
});

const marginBottom = stylex.create({
  none: { marginBottom: space.none },
  xxs: { marginBottom: space.xxs },
  xs: { marginBottom: space.xs },
  sm: { marginBottom: space.sm },
  md: { marginBottom: space.md },
  lg: { marginBottom: space.lg },
  xl: { marginBottom: space.xl },
  xxl: { marginBottom: space.xxl },
  xxxl: { marginBottom: space.xxxl },
});

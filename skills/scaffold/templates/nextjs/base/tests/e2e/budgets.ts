/**
 * What the site must stay within, measured against the production build.
 * Times are milliseconds. Raise a budget only with a reason in the change.
 */
export const budgets = {
  __BUDGETS__
  /** How far a page may shift as it loads and scrolls, as the browser scores layout shift (CLS): the sum of every shift the reader didn't cause. */
  layoutShift: 0,
  /** Lighthouse category scores, 0 to 1. */
  lighthouse: { performance: 0.9, accessibility: 1, "best-practices": 1, seo: 1 },
} as const;

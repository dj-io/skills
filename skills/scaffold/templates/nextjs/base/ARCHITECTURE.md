# Architecture

How __APP_NAME__ is put together: what it is for, how the code is laid out, and the words it uses. For the rules every change follows, see [AGENTS.md](AGENTS.md): this file is the map, that one is the law.

## Purpose

TODO(scaffold): what this site is for and who reads it, in a paragraph.

## Structure

```
src/
  app/          Routes only, a route group per surface: (marketing) for the home page; the 404 and the icon.
  marketing/    The home page, a sub-module per section in page order: Hero/.
  __STRUCTURE__
  site/         The site's own frame and identity: Header/ Footer/ NotFound/ (the 404), Logo/, product.ts (name, tagline, facts), routes.ts.
  ui/           The design system. Knows nothing about the site.
    tokens/       StyleX tokens: color, space, radius, typography, layout, media, motion, shadow, layer.
    primitives/   Box (every token-driven style as a prop) and, on it, Stack, Text, Heading, Column (the page's column); Body, Button, Link, TextLink, Section, Eyebrow.
    motion/       The Motion provider, transition presets, Reveal.
    fonts/ global/
tests/          rules/ (the AGENTS.md rules, read from the source, by rule: structure/ idioms/ unix/ styling/), e2e/ (the production build in Chrome, a folder per surface or concern: marketing/ site/ audits/), visual/ (every part against its screenshot).
```

Imports point one way, `app → feature modules → ui`, and ESLint and the rules tests enforce it.

### The pages

**Home** (`app/(marketing)/page.tsx`), top to bottom: Hero.

**404** (`app/not-found.tsx`): what happened, and the way home.

## Glossary

One name per idea, so a name says what something is. Add a row when the site names something; when touching code that uses another word for one of these, rename it.

| Term | Means | Not |
| --- | --- | --- |
| surface | A part of the site a visitor reads as a whole, with its own route group and feature module: marketing, docs. | section (a band of one page) |
| section | One band of a page, drawn by a `Section`. | block, area |

## Tests

| Suite | Runs | Checks |
| --- | --- | --- |
| `tests/rules/` | `bun run test:rules`, in a fraction of a second | The AGENTS.md rules, read from the source with the TypeScript compiler. |
| `tests/e2e/` | `bun run test:e2e`: builds, serves the production build on :3100, drives the local Chrome | Every section renders in order with no console errors or failed requests; the 404; axe in light and dark; no layout shift; Lighthouse scores for the home page. |
| `tests/visual/` | `bun run test:visual` | Every part of each page, in light and dark, at desktop and phone widths, against its screenshot in `tests/visual/snapshots/`. The first run writes them: run it with `--update-snapshots`, and look over what it wrote. After a deliberate change, rerun with `--update-snapshots=all`. |

Budgets live in `tests/e2e/budgets.ts`. The pages every audit visits are listed in `tests/e2e/sitePages.ts`.

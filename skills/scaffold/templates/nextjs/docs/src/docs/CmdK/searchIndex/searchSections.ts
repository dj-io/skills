import "server-only";

import type { Token } from "marked";

import { docsCatalog, type DocsIndexEntry } from "@/docs/catalog/docsCatalog";
import type { DocsBlock } from "@/docs/md/parseDocsMarkdown";

/** A run of a section's text: plain words, or code as written. */
export type SearchRun = { text: string; code?: true };

/** One block of a section, as the search's preview draws it: a paragraph, a list item, a code sample or a table row. */
export type SearchBlock = { kind: "paragraph" | "item" | "code" | "row"; runs: SearchRun[] };

/**
 * One stretch of a docs page that search can find: the page's opening, or
 * everything under one of its headings up to the next. `id` is unique across
 * the docs, and `href` lands on the heading.
 */
export type SearchSection = { id: string; href: string; group: string; page: string; heading?: string; blocks: SearchBlock[] };

/** Every docs page cut into sections, in sidebar order, for the docs' search to index and preview. Built from the Markdown, so it never drifts from the pages. */
export function searchSections(): SearchSection[] {
  return docsCatalog.pages().flatMap(pageSections);
}

/** A page's opening, its lead, then a section per heading holding the blocks under it. */
function pageSections(entry: DocsIndexEntry): SearchSection[] {
  const document = docsCatalog.document(entry.slug);
  if (!document) return [];
  const { lead, blocks } = document;
  const sections = [emptySection(entry)];
  if (lead.length) sections[0].blocks.push({ kind: "paragraph", runs: inlineRuns(lead) });
  for (const block of blocks) {
    if (block.kind === "heading") sections.push(emptySection(entry, block));
    else sections.at(-1)!.blocks.push(...searchBlocks(block));
  }
  return sections;
}

/** An empty section of a page: its opening with no heading, or what's under one heading, by the id its link lands on. */
function emptySection(entry: DocsIndexEntry, heading?: { id: string; text: string }): SearchSection {
  const anchor = heading ? `#${heading.id}` : "";
  return { id: `${entry.slug}${anchor}`, href: `${entry.href}${anchor}`, group: entry.group, page: entry.title, heading: heading?.text, blocks: [] };
}

/** Inline tokens as runs of plain text and code, links and emphasis reduced to their words, neighbouring plain runs joined. */
function inlineRuns(tokens: Token[]): SearchRun[] {
  const runs: SearchRun[] = [];
  for (const run of tokens.flatMap(tokenRuns)) {
    const last = runs.at(-1);
    if (last && !last.code && !run.code) last.text += run.text;
    else runs.push({ ...run });
  }
  return runs;
}

/** One inline token's runs: code spans as code, tokens with children as their children's words, line breaks as spaces. */
function tokenRuns(token: Token): SearchRun[] {
  if (token.type === "codespan") return [{ text: decodeEntities(token.text), code: true }];
  if ("tokens" in token && token.tokens?.length) return inlineRuns(token.tokens);
  if (token.type === "br") return [{ text: " " }];
  return "text" in token ? [{ text: decodeEntities(token.text) }] : [];
}

/** The few entities Markdown escapes in text, back to their characters. */
function decodeEntities(text: string): string {
  return text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

/** A docs block as the preview's blocks: a list gives one per item, a table one per row. */
function searchBlocks(block: Exclude<DocsBlock, { kind: "heading" }>): SearchBlock[] {
  switch (block.kind) {
    case "paragraph":
    case "callout":
      return [{ kind: "paragraph", runs: inlineRuns(block.tokens) }];
    case "list":
      return block.items.map((item) => ({ kind: "item", runs: inlineRuns(item) }));
    case "code":
      return [{ kind: "code", runs: [{ text: block.samples[0].code, code: true }] }];
    case "table":
      return block.rows.map((row) => ({ kind: "row", runs: row.flatMap((cell, index) => [...(index ? [{ text: " · " }] : []), ...inlineRuns(cell)]) }));
  }
}

import { Lexer, lexer, type Token, type Tokens } from "marked";

import { type CodeSample, codeSample } from "@/docs/md/codeSample";

/** A callout's kind, from GitHub's alert syntax (`> [!NOTE]`). */
export type CalloutTone = "note" | "tip" | "warning";

/** A heading in the page's "On this page" list. */
export type TocEntry = { id: string; text: string; depth: 2 | 3 };

/**
 * A block of a docs page, ready to draw: Markdown's blocks, with code blocks
 * that sit together made one group and GitHub alerts made callouts. A heading
 * that opens a walkthrough's step (`## Step 1: Install the SDK`) carries its
 * step (`Step 1`) apart from the rest of its words.
 */
export type DocsBlock =
  | ({ kind: "heading" } & TocEntry & { step?: string; tokens: Token[] })
  | { kind: "paragraph"; tokens: Token[] }
  | { kind: "list"; ordered: boolean; items: Token[][] }
  | { kind: "code"; samples: CodeSample[] }
  | { kind: "callout"; tone: CalloutTone; tokens: Token[] }
  | { kind: "table"; header: Token[][]; rows: Token[][][] };

/** A docs page, parsed: its title, its lead (and the lead as plain text, for search results), its blocks, and its headings. */
export type DocsDocument = { title: string; lead: Token[]; summary: string; blocks: DocsBlock[]; toc: TocEntry[] };

const calloutTones: Readonly<Record<string, CalloutTone>> = { NOTE: "note", TIP: "tip", WARNING: "warning" };

/** How a walkthrough's step heading begins: `Step`, its number, and a colon. */
const stepPrefix = /^(Step \d+):\s+/;

/**
 * Parses a docs page's Markdown. Its `#` heading is the title and the
 * paragraph after it the lead. Code blocks with nothing between them share
 * one card, each a sample read from its info string (see `codeSample`).
 * Anything the docs don't draw (raw HTML, a plain quote, a fourth-level
 * heading) throws, so it fails the build rather than the page.
 */
export function parseDocsMarkdown(markdown: string): DocsDocument {
  const tokens = lexer(markdown).filter((token) => token.type !== "space");
  const [titleToken, leadToken, ...rest] = tokens;
  if (titleToken?.type !== "heading" || titleToken.depth !== 1) throw new Error("A docs page starts with its # title.");
  const lead = leadToken?.type === "paragraph" ? (leadToken as Tokens.Paragraph) : undefined;
  const blocks = withUniqueIds(toBlocks(lead ? rest : tokens.slice(1)));
  return {
    title: titleToken.text,
    lead: lead?.tokens ?? [],
    summary: lead ? plainText(lead.text) : "",
    blocks,
    toc: blocks.flatMap((block) => (block.kind === "heading" ? [{ id: block.id, text: block.text, depth: block.depth }] : [])),
  };
}

/** The blocks, each heading whose words repeat an earlier one's given the next free id (`errors`, `errors-2`), so every link on the page lands on one heading. */
function withUniqueIds(blocks: DocsBlock[]): DocsBlock[] {
  const taken = new Set<string>();
  return blocks.map((block) => {
    if (block.kind !== "heading") return block;
    const id = freeId(block.id, taken);
    taken.add(id);
    return { ...block, id };
  });
}

/** `id` if no heading has it yet, else it with the lowest suffix from 2 that none has. */
function freeId(id: string, taken: ReadonlySet<string>): string {
  if (!taken.has(id)) return id;
  let suffix = 2;
  while (taken.has(`${id}-${suffix}`)) suffix += 1;
  return `${id}-${suffix}`;
}

/** Turns Markdown's block tokens into the docs' blocks, folding each run of code blocks into one group. */
function toBlocks(tokens: Token[]): DocsBlock[] {
  const blocks: DocsBlock[] = [];
  for (const token of tokens) {
    const last = blocks.at(-1);
    if (token.type === "code" && last?.kind === "code") last.samples.push(codeSample(token as Tokens.Code));
    else blocks.push(toBlock(token));
  }
  return blocks;
}

/** One block token, as the docs draw it. */
function toBlock(token: Token): DocsBlock {
  switch (token.type) {
    case "heading":
      return heading(token as Tokens.Heading);
    case "paragraph":
      return { kind: "paragraph", tokens: (token as Tokens.Paragraph).tokens };
    case "list":
      return { kind: "list", ordered: (token as Tokens.List).ordered, items: (token as Tokens.List).items.map(listItem) };
    case "code":
      return codeBlock(token as Tokens.Code);
    case "blockquote":
      return callout(token as Tokens.Blockquote);
    case "table":
      return table(token as Tokens.Table);
    default:
      throw new Error(`The docs don't draw Markdown's "${token.type}": ${token.raw.slice(0, 60)}`);
  }
}

/** A `##` or `###` heading, with the id its link and the "On this page" entry point at, and its step if it opens one. */
function heading(token: Tokens.Heading): DocsBlock {
  if (token.depth !== 2 && token.depth !== 3) throw new Error(`Docs headings are ## or ###: ${token.raw.trim()}`);
  const id = token.text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const step = stepPrefix.exec(token.text);
  const tokens = step ? Lexer.lexInline(token.text.slice(step[0].length)) : token.tokens;
  return { kind: "heading", depth: token.depth, id, text: plainText(token.text), step: step?.[1], tokens };
}

/** Markdown's inline marks taken out, for text read outside the page: search results and the "On this page" list. */
function plainText(markdown: string): string {
  return markdown.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*_]/g, "");
}

/** A list item's inline tokens: items hold one line of text, never a nested list. */
function listItem(item: Tokens.ListItem): Token[] {
  return item.tokens.flatMap((token) => {
    if (token.type === "text" || token.type === "paragraph") return (token as Tokens.Text).tokens ?? [token];
    throw new Error(`A docs list item holds text only: ${item.raw.trim()}`);
  });
}

/** A fenced code block, as a card of its one sample. */
function codeBlock(token: Tokens.Code): DocsBlock {
  return { kind: "code", samples: [codeSample(token)] };
}

/** A GitHub alert (`> [!NOTE]` and its text) as a callout. */
function callout(token: Tokens.Blockquote): DocsBlock {
  const alert = /^\[!(\w+)\]\s*/.exec(token.text);
  const tone = alert && calloutTones[alert[1]];
  if (!alert || !tone) throw new Error(`A docs quote is a callout: > [!NOTE], [!TIP] or [!WARNING]. Got: ${token.raw.slice(0, 60)}`);
  const body = lexer(token.text.slice(alert[0].length)).filter((block) => block.type === "paragraph");
  return { kind: "callout", tone, tokens: body.flatMap((paragraph) => (paragraph as Tokens.Paragraph).tokens) };
}

/** A table's header cells and rows, each cell its inline tokens. */
function table(token: Tokens.Table): DocsBlock {
  return {
    kind: "table",
    header: token.header.map((cell) => cell.tokens),
    rows: token.rows.map((row) => row.map((cell) => cell.tokens)),
  };
}

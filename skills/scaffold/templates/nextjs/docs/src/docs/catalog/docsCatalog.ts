import "server-only";

import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";

import { docsHref } from "@/docs/catalog/docsHref";
import { docsNav } from "@/docs/catalog/docsNav";
import { docsPageFile } from "@/docs/catalog/docsPageFile";
import { type DocsDocument, parseDocsMarkdown } from "@/docs/md/parseDocsMarkdown";
import { expandSnippets } from "@/docs/md/snippets/expandSnippets";
import { product } from "@/site/product";

/** A docs page as the sidebar, search and llms.txt list it: where it lives and what it's called. */
export type DocsIndexEntry = { slug: string; group: string; title: string; summary: string; href: string };

/** One group of the docs, as the sidebar heads it: its name, then its pages in order. */
export type DocsGroup = { group: string; pages: ReadonlyArray<DocsIndexEntry> };

/** A docs page as written: its slug, its sidebar group, and its Markdown with every snippet filled in. */
export type DocsSource = {
  slug: string;
  group: string;
  markdown: string;
  /** The page as the docs publish it, for "View as Markdown", "Copy for LLM" and llms-full.txt: its group as a small heading, then the page. */
  published: string;
};

/** Where the docs' page folders are. */
const DOCS = join(process.cwd(), "src/docs");

/** Whether every page is read afresh each time it's asked for, so an edit shows while the dev server runs. */
const READ_FRESH = process.env.NODE_ENV === "development";

/**
 * Every docs page, read from its Markdown in its folder, in the order the
 * sidebar lists them: what each page is called, where its source is, and the
 * docs as a whole for search engines and LLMs. A build reads and parses each
 * page once; the dev server reads the files each time it's asked, so a page
 * edited while it runs shows at once.
 */
class DocsCatalog {
  private readonly sources = new Map<string, DocsSource | undefined>();
  private readonly documents = new Map<string, DocsDocument | undefined>();

  /** Every page in sidebar order, with the title and summary its Markdown opens with. */
  pages(): DocsIndexEntry[] {
    return this.groups().flatMap(({ pages }) => pages);
  }

  /** The pages under their groups, in sidebar order: what the sidebar, the overview's Explore and llms.txt list. */
  groups(): DocsGroup[] {
    return docsNav.map(({ group, pages }) => ({ group, pages: pages.map(({ slug }) => this.entry(group, slug)) }));
  }

  /**
   * A page as written, its snippets filled in; `undefined` when the sidebar lists no such page.
   * @param slug The page's slug: "your-tools".
   */
  source(slug: string): DocsSource | undefined {
    return DocsCatalog.remember(this.sources, slug, () => DocsCatalog.read(slug));
  }

  /**
   * A page parsed into its title, lead, blocks and headings; `undefined` when the sidebar lists no such page.
   * @param slug The page's slug: "your-tools".
   */
  document(slug: string): DocsDocument | undefined {
    return DocsCatalog.remember(this.documents, slug, () => {
      const source = this.source(slug);
      return source && parseDocsMarkdown(source.markdown);
    });
  }

  /**
   * A page's title and search description, from its Markdown; empty for a slug with no page, which then 404s.
   * @param slug The page's slug: "your-tools".
   */
  metadata(slug: string): Metadata {
    const listed = DocsCatalog.listing(slug);
    if (!listed) return {};
    const { title, summary } = this.entry(listed.group, slug);
    return summary ? { title, description: summary } : { title };
  }

  /**
   * The slugs a docs route builds ahead, as Next's static params.
   * @param route `page` for /docs/<slug>, every page but the overview, which is /docs itself; `markdown` for every page's Markdown, the overview's included.
   */
  slugs(route: "page" | "markdown"): Array<{ slug: string }> {
    return docsNav
      .flatMap(({ pages }) => pages.map(({ slug }) => ({ slug })))
      .filter(({ slug }) => route === "markdown" || slug !== "overview");
  }

  /** The docs for LLMs, per llmstxt.org: what the product is, then every page, linked to its Markdown, under its group. */
  llmsTxt(): string {
    const groups = this.groups().map(({ group, pages }) => [`## ${group}`, ...pages.map((page) => `- [${page.title}](${page.href}.md)${page.summary ? `: ${page.summary}` : ""}`)].join("\n"));
    return `${[`# ${product.name}`, `> ${product.description}`, ...groups, "Every page at once: [/llms-full.txt](/llms-full.txt)"].join("\n\n")}\n`;
  }

  /** Every page as the docs publish it, in sidebar order, in one file: for an LLM to read the docs whole. */
  llmsFullTxt(): string {
    return `${this.pages()
      .map((page) => this.source(page.slug)?.published ?? "")
      .join("\n\n---\n\n")}\n`;
  }

  /** A listed page's entry: its title and summary read from its Markdown. */
  private entry(group: string, slug: string): DocsIndexEntry {
    const document = this.document(slug);
    if (!document) throw new Error(`The docs' nav lists "${slug}", which has no page.`);
    return { slug, group, title: document.title, summary: document.summary, href: docsHref(slug) };
  }

  /** A listed page read from its file, its snippets filled in. */
  private static read(slug: string): DocsSource | undefined {
    const listed = DocsCatalog.listing(slug);
    if (!listed) return undefined;
    const markdown = expandSnippets(readFileSync(join(DOCS, docsPageFile(listed.group, slug)), "utf8"));
    return { slug, group: listed.group, markdown, published: `#### ${listed.group}\n\n${markdown}` };
  }

  /** What `read` gives for `slug`, kept in `memo` after the first time unless pages are read afresh. */
  private static remember<Value>(memo: Map<string, Value>, slug: string, read: () => Value): Value {
    if (READ_FRESH) return read();
    if (!memo.has(slug)) memo.set(slug, read());
    return memo.get(slug) as Value;
  }

  /** Where the sidebar lists a slug: its group, or `undefined` if it lists no such page. */
  private static listing(slug: string): { group: string } | undefined {
    for (const { group, pages } of docsNav) {
      const page = pages.find((candidate) => candidate.slug === slug);
      if (page) return { group };
    }
    return undefined;
  }
}

/** The docs' pages, read from their Markdown: the one catalog every docs page, route and index reads. */
export const docsCatalog = new DocsCatalog();

import type { Token } from "marked";

import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { DataTable } from "@/ui/DataTable/DataTable";

/** A table in a docs page, each cell's Markdown drawn inline. */
export function Table({ header, rows }: { header: ReadonlyArray<ReadonlyArray<Token>>; rows: ReadonlyArray<ReadonlyArray<ReadonlyArray<Token>>> }) {
  return (
    <DataTable
      header={header.map((cell, index) => (
        <MarkdownInline key={index} tokens={cell} />
      ))}
      rows={rows.map((row) => row.map((cell, index) => <MarkdownInline key={index} tokens={cell} />))}
    />
  );
}

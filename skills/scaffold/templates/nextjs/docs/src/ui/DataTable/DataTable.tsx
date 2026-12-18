import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";
import { space } from "@/ui/tokens/space.stylex";

type DataTableProps = {
  /** Each column's name, in order. */
  header: ReadonlyArray<ReactNode>;
  /** Each row's cells, a cell per column. */
  rows: ReadonlyArray<ReadonlyArray<ReactNode>>;
};

/** A table in a rounded, ruled frame: its head on the surface, its rows ruled apart. It scrolls sideways rather than squeezing on a narrow screen. */
export function DataTable({ header, rows }: DataTableProps) {
  return (
    <Box radius="lg" border="line" xstyle={styles.frame}>
      <Box as="table" width="full" xstyle={styles.table}>
        <Box as="thead" fill="surface">
          <Box as="tr">
            {header.map((cell, index) => (
              <Text as="th" key={index} size="sm" weight="medium" xstyle={styles.cell}>
                {cell}
              </Text>
            ))}
          </Box>
        </Box>
        <Box as="tbody">
          {rows.map((row, index) => (
            <Box as="tr" key={index}>
              {row.map((cell, column) => (
                <Text as="td" key={column} size="sm" tone="muted" ruled="top" xstyle={styles.cell}>
                  {cell}
                </Text>
              ))}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

const styles = stylex.create({
  frame: { overflowX: "auto", overflowY: "hidden" },
  table: { borderCollapse: "collapse" },
  cell: { paddingBlock: space.sm, paddingInline: space.md, verticalAlign: "top", textAlign: "start" },
});

"use client";

import { useEffect, useRef } from "react";

import { PreviewBlock } from "@/docs/CmdK/Preview/PreviewBlock";
import type { SearchHit } from "@/docs/CmdK/SearchHit";
import { sectionBreadcrumb } from "@/docs/CmdK/sectionBreadcrumb";
import { searchCopy } from "@/docs/CmdK/searchCopy";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/**
 * The highlighted result, read in full beside the list: where it sits, its
 * heading, and its blocks, scrolled to the first word that matched, so a
 * reader can tell it's the one before they open it.
 */
export function Preview({ hit }: { hit?: SearchHit }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const first = ref.current?.querySelector("mark");
    (first ?? ref.current)?.scrollIntoView({ block: first ? "center" : "start" });
  }, [hit]);
  if (!hit)
    return (
      <Text size="sm" tone="subtle" padding="lg">
        {searchCopy.previewEmpty}
      </Text>
    );
  const { section, terms } = hit;
  return (
    <Stack ref={ref} gap="sm" padding="lg">
      <Text size="xs" tone="subtle">
        {sectionBreadcrumb(section)}
      </Text>
      <Heading level={2} size="sm">
        {section.heading ?? section.page}
      </Heading>
      {section.blocks.map((block, index) => (
        <PreviewBlock key={index} block={block} terms={terms} />
      ))}
    </Stack>
  );
}

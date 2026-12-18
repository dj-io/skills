import { FileText } from "lucide-react";

import { articleCopy } from "@/docs/md/primitives/MarkdownPage/Article/articleCopy";
import { docsHref } from "@/docs/catalog/docsHref";
import type { DocsSource } from "@/docs/catalog/docsCatalog";
import { CopyButton } from "@/ui/code/CopyButton";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** What a reader can do from the page: copy it for an LLM, or open it as Markdown. */
export function PageActions({ source }: { source: DocsSource }) {
  return (
    <Stack direction="row" align="center" gap="md" wrap>
      <CopyButton text={source.published} label={articleCopy.copyLabel}>
        {articleCopy.copyForLlm}
      </CopyButton>
      <TextLink href={`${docsHref(source.slug)}.md`} size="sm" gap="xs">
        <FileText size={14} aria-hidden />
        {articleCopy.viewMarkdown}
      </TextLink>
    </Stack>
  );
}

import type { ReactNode } from "react";
import type { Token, Tokens } from "marked";

import { Text } from "@/ui/primitives/Text/Text";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** One inline token, its children drawn in turn; anything else (raw HTML, an image) throws, so it fails the build. */
function inline(token: Token, key: number): ReactNode {
  switch (token.type) {
    case "text":
    case "escape":
      return "tokens" in token && token.tokens ? <MarkdownInline key={key} tokens={token.tokens} /> : token.text;
    case "strong":
      return (
        <Text as="strong" key={key} weight="semibold" tone="ink">
          <MarkdownInline tokens={(token as Tokens.Strong).tokens} />
        </Text>
      );
    case "em":
      return (
        <Text as="em" key={key}>
          <MarkdownInline tokens={(token as Tokens.Em).tokens} />
        </Text>
      );
    case "codespan":
      return (
        <Text as="code" key={key} mono size="sm" leading="inherit" tone="ink" paddingInline="xxs" radius="sm" fill="raised">
          {token.text}
        </Text>
      );
    case "link":
      return (
        <TextLink key={key} href={(token as Tokens.Link).href} tone="underlined">
          <MarkdownInline tokens={(token as Tokens.Link).tokens} />
        </TextLink>
      );
    case "br":
      return <br key={key} />;
    default:
      throw new Error(`The docs don't draw inline "${token.type}": ${token.raw}`);
  }
}

/** Inline Markdown, drawn: text, bold, italics, code, links and line breaks. */
export function MarkdownInline({ tokens }: { tokens: ReadonlyArray<Token> }) {
  return tokens.map(inline);
}

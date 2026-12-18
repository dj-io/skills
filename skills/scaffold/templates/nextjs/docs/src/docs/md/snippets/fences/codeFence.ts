/** A fenced code block, as the docs' Markdown writes one: its info string (the language, then a tab label), around its code. */
export function codeFence(info: string, code: string): string {
  return ["```" + info, code.trim(), "```"].join("\n");
}

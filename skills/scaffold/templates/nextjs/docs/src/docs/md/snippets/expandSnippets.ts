import { docsSnippets } from "@/docs/md/snippets/docsSnippets";

/** A line that is a snippet's name in braces, and nothing else. */
const placeholder = /^\{\{([\w:-]+)\}\}$/;
/** A line that opens or closes a code fence: three or more backticks or tildes, indented at most three spaces. */
const fenceMarker = /^ {0,3}(`{3,}|~{3,})/;

/**
 * Fills each `{{name}}` line of a page with the snippet of that name, and any a
 * snippet holds in turn (a release note's `{{install}}`). Lines inside a code
 * fence are left as written. An unknown name, or a snippet that holds itself,
 * throws, so either fails the build.
 */
export function expandSnippets(markdown: string): string {
  return expandWithin(markdown, []);
}

/** `markdown` with its placeholders filled, `expanding` being the snippets already being filled around it, outermost first. */
function expandWithin(markdown: string, expanding: readonly string[]): string {
  const lines: string[] = [];
  let fence: string | undefined;
  for (const line of markdown.split("\n")) {
    const name = fence ? undefined : placeholder.exec(line)?.[1];
    lines.push(name ? snippet(name, expanding) : line);
    fence = fenceAfter(line, fence);
  }
  return lines.join("\n");
}

/** The snippet named `name`, its own placeholders filled. */
function snippet(name: string, expanding: readonly string[]): string {
  if (expanding.includes(name)) throw new Error(`The docs snippet "${name}" holds itself: ${[...expanding, name].join(" → ")}.`);
  const text = docsSnippets[name];
  if (text === undefined) throw new Error(`No docs snippet is named "${name}".`);
  return expandWithin(text, [...expanding, name]);
}

/** The fence open after `line`, given the one open before it: a fence closes on a bare marker of its own kind at least as long. */
function fenceAfter(line: string, fence: string | undefined): string | undefined {
  const marker = fenceMarker.exec(line)?.[1];
  if (!marker) return fence;
  if (!fence) return marker;
  const closes = marker[0] === fence[0] && marker.length >= fence.length && line.trim() === marker;
  return closes ? undefined : fence;
}

/**
 * Text served as a file, for a route to return: Markdown or plain text, in UTF-8.
 * @param type The media type: "text/markdown" for a page's Markdown, "text/plain" for llms.txt.
 */
export function textResponse(text: string, type: "text/markdown" | "text/plain", status = 200): Response {
  return new Response(text, { status, headers: { "content-type": `${type}; charset=utf-8` } });
}

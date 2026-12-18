/**
 * The words a search matched, as one pattern that finds each wherever it
 * starts a word, longest first so "streaming" wins over "stream";
 * `undefined` when there are none to find.
 */
export function termPattern(terms: ReadonlyArray<string>): RegExp | undefined {
  if (!terms.length) return undefined;
  const words = [...terms].sort((a, b) => b.length - a.length).map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`\\b(${words.join("|")})`, "gi");
}

/** Which side of the process boundary a package is on: main's, the renderer's, or what they share. */
export type Side = "desktop" | "renderer" | "contracts";

/** Where a source file sits: its package, and its path inside that package's src/ (`main/appearance/Appearance.ts`). */
export type Code = { side: Side; inner: string };

/** Where `path` sits among the packages, or undefined for tests and config. */
export function codeOf(path: string): Code | undefined {
  const match = /^(?:apps|packages)\/(desktop|renderer|contracts)\/src\/(.+)$/.exec(path);
  return match ? { side: match[1] as Side, inner: match[2] } : undefined;
}

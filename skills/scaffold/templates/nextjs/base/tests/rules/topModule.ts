/** The top-level module a path under src/ belongs to: `app`, `ui`, or a feature module such as `marketing`. */
export function topModule(path: string): string | undefined {
  return path.startsWith("src/") ? path.split("/")[1] : undefined;
}

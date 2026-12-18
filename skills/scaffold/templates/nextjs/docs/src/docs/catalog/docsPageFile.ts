/**
 * Where a docs page's Markdown lives, from the docs' folder: in its group's
 * folder, then its own, both named as the sidebar names them in PascalCase,
 * and the file in camelCase: `Tools/YourTools/yourTools.md`.
 * @param group The sidebar group's name: "Get started".
 */
export function docsPageFile(group: string, slug: string): string {
  const pascal = (words: string) => words.replace(/(?:^|[\s-])(\w)/g, (_, letter: string) => letter.toUpperCase());
  const camel = slug.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
  return `${pascal(group)}/${pascal(slug)}/${camel}.md`;
}

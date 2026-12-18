/** Where a docs page lives: the overview at `/docs`, every other page at `/docs/<slug>`. */
export function docsHref(slug: string): string {
  return slug === "overview" ? "/docs" : `/docs/${slug}`;
}

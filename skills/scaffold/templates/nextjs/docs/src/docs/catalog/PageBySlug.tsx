import { notFound } from "next/navigation";

import { docsPages } from "@/docs/catalog/docsPages";

/** The docs page a URL's slug names, drawn by its own component; a slug with no page is a 404. It reads the URL, so the route renders it under a `Suspense` boundary. */
export async function PageBySlug({ params }: { params: Promise<{ slug: string }> }) {
  const Page = docsPages[(await params).slug];
  if (!Page) notFound();
  return <Page />;
}

import { NotFound } from "@/site/NotFound/NotFound";

/** A docs address with no page: the site's 404, under the docs layout, which already brings the header. */
export default function DocsNotFoundPage() {
  return (
    <main>
      <NotFound />
    </main>
  );
}

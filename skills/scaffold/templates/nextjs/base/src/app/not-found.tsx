import { NotFound } from "@/site/NotFound/NotFound";
import { Footer } from "@/site/Footer/Footer";
import { Header } from "@/site/Header/Header";

/**
 * Any address the site doesn't have. It renders under the root layout, outside
 * the marketing group, so it brings the site's header and footer itself.
 */
export default function NotFoundPage() {
  return (
    <>
      <Header />
      <main>
        <NotFound />
      </main>
      <Footer />
    </>
  );
}

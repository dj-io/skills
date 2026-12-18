import { Footer } from "@/site/Footer/Footer";
import { Header } from "@/site/Header/Header";

/** Chrome for the marketing pages: the site's header and footer around them. Other surfaces get their own route groups and layouts. */
export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

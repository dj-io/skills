import { CodeLanguageProvider } from "@/docs/md/primitives/CodeGroup/codeLanguage/CodeLanguageProvider";
import { CmdK } from "@/docs/CmdK/CmdK";
import { Header } from "@/site/Header/Header";
import { Wordmark } from "@/site/Logo/Wordmark";

/** Chrome for the docs: the site's header, with the docs' search in it, over the docs' own three columns, no footer, and the reader's code language held across pages. */
export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header search={<CmdK brand={<Wordmark />} />} />
      <CodeLanguageProvider>{children}</CodeLanguageProvider>
    </>
  );
}

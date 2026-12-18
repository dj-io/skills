import { docsHref } from "@/docs/catalog/docsHref";
import { docsNav } from "@/docs/catalog/docsNav";

/** Every page the site serves, for the audits that check them all: the home page, the 404, and each docs page. */
export const sitePages: ReadonlyArray<string> = ["/", "/missing-page", ...docsNav.flatMap(({ pages }) => pages.map(({ slug }) => docsHref(slug)))];

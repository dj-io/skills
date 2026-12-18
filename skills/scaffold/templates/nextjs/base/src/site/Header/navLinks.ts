import { routes } from "@/site/routes";

/** The header's links, left to right: where a visitor can go from any page. */
export const navLinks: ReadonlyArray<{ href: string; label: string }> = [
  __NAV_LINKS__
  { href: routes.contact, label: "Contact" },
  __ACCOUNT_LINKS__
];

const name = "__APP_NAME__";

/**
 * What the site is about, in the words it uses everywhere. Copy that
 * describes the product lives here, not inside components.
 */
export const product = {
  name,
  tagline: "Say what it does in one line.",
  /** Under the logo in the footer: the short version, the name already beside it. */
  summary: "Say what it is and who it's for, in a sentence.",
  /** For search results and link previews: the whole pitch, named, in under 160 characters. */
  description: `${name} does one thing well. Say what, and for whom, in under 160 characters.`,
} as const;

import { Geist, Geist_Mono } from "next/font/google";

/**
 * Placeholder families. The variables are read by fontFamily in typography.stylex.ts.
 * next/font needs each loader's result assigned to a module-level const.
 */
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/** The site's two families, sans and mono, as CSS variables for the root element. */
export const fonts = { sans, mono };

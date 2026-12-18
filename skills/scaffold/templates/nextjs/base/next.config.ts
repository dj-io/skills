import type { NextConfig } from "next";
import withStyleX from "@stylexswc/nextjs-plugin/turbopack";

import { rsOptions } from "./stylex.config.mjs";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["motion"],
  },
};

// StyleX runs as an SWC-based (Rust) loader inside Turbopack. No Babel.
// CSS extraction is owned by the PostCSS plugin; see postcss.config.mjs.
export default withStyleX({ rsOptions })(nextConfig);

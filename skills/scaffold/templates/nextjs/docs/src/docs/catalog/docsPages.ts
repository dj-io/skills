import type { ComponentType } from "react";

import { Quickstart } from "@/docs/GetStarted/Quickstart/Quickstart";

/** Every docs page at /docs/<slug>, by slug, as the page's own component; the overview, at /docs, draws its own. */
export const docsPages: Readonly<Record<string, ComponentType>> = {
  "quickstart": Quickstart,
};

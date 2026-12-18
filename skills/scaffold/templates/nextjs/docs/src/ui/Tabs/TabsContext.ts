import { createContext } from "react";

/** The value of the tab the nearest <Tabs> has selected, or null outside one. */
export const TabsContext = createContext<string | null>(null);

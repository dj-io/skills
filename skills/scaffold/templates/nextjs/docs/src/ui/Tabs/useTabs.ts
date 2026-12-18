import { use } from "react";

import { TabsContext } from "@/ui/Tabs/TabsContext";

/** The value of the tab the enclosing <Tabs> has selected. Throws outside one. */
export function useTabs(): string {
  const value = use(TabsContext);
  if (value === null) throw new Error("Tab and WhenTab must render inside <Tabs>.");
  return value;
}

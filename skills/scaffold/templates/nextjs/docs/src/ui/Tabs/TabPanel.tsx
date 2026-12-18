"use client";

import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";

/**
 * Renders its children only while selected. Children are usually Server
 * Components (highlighted code), passed through without becoming client code.
 */
export function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  return <BaseTabs.Panel value={value}>{children}</BaseTabs.Panel>;
}

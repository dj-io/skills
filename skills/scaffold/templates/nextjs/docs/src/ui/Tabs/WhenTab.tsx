"use client";

import type { ReactNode } from "react";

import { useTabs } from "@/ui/Tabs/useTabs";

/**
 * Renders children only while `value` is selected, with no wrapper element.
 * For controls that follow a tab (a copy button) rather than panel content.
 */
export function WhenTab({ value, children }: { value: string; children: ReactNode }) {
  return useTabs() === value ? children : null;
}

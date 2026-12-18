import { useSyncExternalStore } from "react";

/** The platform never changes while the page is open, so there's nothing to listen for. */
function subscribe(): () => void {
  return () => {};
}

/** ⌘ on a Mac, iPhone or iPad; Ctrl on anything else. */
function readModifier(): string {
  return /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl ";
}

/** The key shortcuts are held with on the reader's machine: ⌘ on Apple's, Ctrl elsewhere. The server, which can't tell, renders ⌘. */
export function useModifierKey(): string {
  return useSyncExternalStore(subscribe, readModifier, () => "⌘");
}

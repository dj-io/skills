import { useEffect } from "react";

/**
 * Calls `onPress` when the reader presses ⌘ or Ctrl with `key`, anywhere on
 * the page, in place of what the browser would do.
 * @param key The letter, as `event.key` gives it in lower case ("k").
 */
export function useOpenShortcut(key: string, onPress: () => void) {
  useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== key) return;
      event.preventDefault();
      onPress();
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [key, onPress]);
}

import type { AppBridge } from "@contracts/bridge/AppBridge";

declare global {
  interface Window {
    /** The features in main, as the preload exposes them. Read through `mirrors`, never directly. */
    app: AppBridge;
  }
}

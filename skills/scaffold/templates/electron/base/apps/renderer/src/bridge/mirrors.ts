import type { AppBridge } from "@contracts/bridge/AppBridge";
import { Mirror } from "@renderer/bridge/Mirror";

/** Every feature's mirror, by its contract's name (`mirrors.appearance`). Built from what the preload put on `window.app`, so a new contract gets its mirror with no code here. */
export const mirrors = Object.fromEntries(Object.entries(window.app).map(([name, api]) => [name, new Mirror(api)])) as { [K in keyof AppBridge]: Mirror<AppBridge[K]> };

import type { z } from "zod";

import type { Contract } from "@contracts/bridge/contract";
import type { contracts } from "@contracts/contracts";

/** What the renderer reaches of one feature: its state now, each new state, and its calls. */
type FeatureApi<C extends Contract> = {
  snapshot(): Promise<z.output<C["state"]>>;
  subscribe(listener: (state: z.output<C["state"]>) => void): () => void;
  calls: { [K in keyof C["calls"]]: (input: z.input<C["calls"][K]["input"]>) => Promise<z.output<C["calls"][K]["output"]>> };
};

/** What the preload puts on `window.app`: each registered contract's API, by the contract's name. */
export type AppBridge = { [C in (typeof contracts)[number] as C["name"]]: FeatureApi<C> };

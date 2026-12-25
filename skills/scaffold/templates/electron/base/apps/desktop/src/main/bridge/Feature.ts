import type { z } from "zod";

import type { Contract } from "@contracts/bridge/contract";
import type { StateCell } from "@desktop/main/bridge/StateCell";

/** What a feature's entry class in main gives the bridge for its contract: its state, and a method per call, taking the parsed input. */
export type Feature<C extends Contract> = { readonly state: StateCell<z.output<C["state"]>> } & {
  [K in keyof C["calls"]]: (input: z.output<C["calls"][K]["input"]>) => Promise<z.input<C["calls"][K]["output"]>>;
};

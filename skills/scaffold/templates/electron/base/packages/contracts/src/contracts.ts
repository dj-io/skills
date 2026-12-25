import { appearanceContract } from "@contracts/appearance/appearanceContract";

/** Every feature's contract. A contract listed here is served by main, exposed by the preload and mirrored in the renderer, and main fails to compile until its feature implements it. */
export const contracts = [appearanceContract] as const;

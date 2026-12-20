import type { contracts } from "@contracts/contracts";
import type { Feature } from "@desktop/main/bridge/Feature";

/** Every registered contract's feature, by the contract's name: what the bridge serves. Main fails to compile while a contract has no feature. */
export type Features = { [C in (typeof contracts)[number] as C["name"]]: Feature<C> };

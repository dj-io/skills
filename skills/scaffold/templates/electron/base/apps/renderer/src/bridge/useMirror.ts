import { useStore } from "zustand";

import type { FeatureApi, Mirror, MirrorState } from "@renderer/bridge/Mirror";

/** Reads what `select` picks from a feature's mirrored state, and redraws when it changes. */
export function useMirror<A extends FeatureApi, T>(mirror: Mirror<A>, select: (state: MirrorState<A>) => T): T {
  return useStore(mirror.store, select);
}

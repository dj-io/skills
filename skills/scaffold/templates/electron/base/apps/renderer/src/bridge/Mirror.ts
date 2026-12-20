import { createStore, type StoreApi } from "zustand/vanilla";

import type { AppBridge } from "@contracts/bridge/AppBridge";

/** One feature's API on `window.app`. */
export type FeatureApi = AppBridge[keyof AppBridge];

/** The state a feature's API carries, as its mirror holds it. */
export type MirrorState<A extends FeatureApi> = Awaited<ReturnType<A["snapshot"]>>;

/**
 * A feature's state in main, mirrored in the renderer as a Zustand store.
 * It takes main's state on start, then each new state main sends, so a view
 * reads it like local state and never asks for it again. Changes go the
 * other way only through the feature's calls: the renderer never sets the
 * mirror itself.
 */
export class Mirror<A extends FeatureApi> {
  /** The mirrored state: read it in a view with `useMirror`. */
  readonly store: StoreApi<MirrorState<A>>;
  /** The feature's calls, answered by main. */
  readonly calls: A["calls"];
  /** Settles once the store holds main's state. The renderer draws after every mirror is ready. */
  readonly ready: Promise<void>;
  private heardChange = false;

  /** @param api The feature's API, from `window.app`. */
  constructor(api: A) {
    this.calls = api.calls;
    this.store = createStore<MirrorState<A>>(() => ({}) as MirrorState<A>);
    api.subscribe((state) => this.take(state as MirrorState<A>));
    this.ready = api.snapshot().then((state) => this.takeFirst(state as MirrorState<A>));
  }

  private take(state: MirrorState<A>): void {
    this.heardChange = true;
    this.store.setState(state, true);
  }

  /** Main's state at start, unless a change already overtook it. */
  private takeFirst(state: MirrorState<A>): void {
    if (!this.heardChange) this.store.setState(state, true);
  }
}

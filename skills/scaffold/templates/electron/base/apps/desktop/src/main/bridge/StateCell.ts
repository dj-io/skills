/**
 * A feature's state in main: the value now, replaced whole on each change,
 * with every listener told of the new value. The bridge listens and mirrors
 * each value to every window, so a feature only ever sets its state.
 */
export class StateCell<S> {
  private readonly listeners = new Set<(state: S) => void>();

  /** @param value The state the feature starts with. */
  constructor(private value: S) {}

  /** The state now. */
  get(): S {
    return this.value;
  }

  /** Replaces the state and tells every listener. */
  set(next: S): void {
    this.value = next;
    for (const listener of this.listeners) listener(next);
  }

  /** Calls `listener` with each new state, and returns the function that stops it. */
  subscribe(listener: (state: S) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

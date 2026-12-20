/** The IPC channel names a contract travels on, so main and the preload never spell one by hand. */
export const channels = {
  /** The renderer asks for the feature's state now. */
  state: (contract: string) => `${contract}:state`,
  /** Main sends each new state of the feature to every window. */
  changed: (contract: string) => `${contract}:changed`,
  /** The renderer makes one of the feature's calls. */
  call: (contract: string, call: string) => `${contract}:call:${call}`,
};

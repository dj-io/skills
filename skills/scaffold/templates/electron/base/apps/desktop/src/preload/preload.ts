import { contextBridge, ipcRenderer, type IpcRendererEvent } from "electron";

import { channels } from "@contracts/bridge/channels";
import type { Contract } from "@contracts/bridge/contract";
import { contracts } from "@contracts/contracts";

contextBridge.exposeInMainWorld("app", Object.fromEntries(contracts.map((contract) => [contract.name, featureApi(contract)])));

/** One contract's API for the renderer: its state, each new state, and a function per call. Never `ipcRenderer` itself, so the page can reach only these channels. */
function featureApi(contract: Contract) {
  return {
    snapshot: () => ipcRenderer.invoke(channels.state(contract.name)),
    subscribe: (listener: (state: unknown) => void) => {
      const forward = (_event: IpcRendererEvent, state: unknown) => listener(state);
      ipcRenderer.on(channels.changed(contract.name), forward);
      return () => ipcRenderer.off(channels.changed(contract.name), forward);
    },
    calls: Object.fromEntries(Object.keys(contract.calls).map((call) => [call, (input: unknown) => ipcRenderer.invoke(channels.call(contract.name, call), input)])),
  };
}

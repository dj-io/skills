import { BrowserWindow, ipcMain, type IpcMainInvokeEvent } from "electron";

import { channels } from "@contracts/bridge/channels";
import type { Contract } from "@contracts/bridge/contract";
import { contracts } from "@contracts/contracts";
import type { Feature } from "@desktop/main/bridge/Feature";
import type { Features } from "@desktop/main/bridge/Features";
import { MainWindow } from "@desktop/main/window/MainWindow";

/**
 * Carries every contract between main and the renderer, so no feature has
 * IPC code of its own. For each contract it answers the renderer's request
 * for the state and each call, parsing the call's input with the contract's
 * schema, and sends each new state to every window. It answers only the
 * app's own pages.
 */
export class Bridge {
  /** @param features Each contract's feature, by the contract's name. */
  constructor(private readonly features: Features) {}

  /** Starts answering every registered contract. */
  serve(): void {
    for (const contract of contracts) this.serveContract(contract, this.features[contract.name] as unknown as Feature<Contract>);
  }

  private serveContract(contract: Contract, feature: Feature<Contract>): void {
    ipcMain.handle(channels.state(contract.name), (event) => {
      Bridge.trust(event);
      return feature.state.get();
    });
    for (const [call, schema] of Object.entries(contract.calls))
      ipcMain.handle(channels.call(contract.name, call), (event, input: unknown) => {
        Bridge.trust(event);
        return feature[call](schema.input.parse(input));
      });
    feature.state.subscribe((state) => Bridge.broadcast(channels.changed(contract.name), state));
  }

  /** Refuses IPC from any frame that isn't one of the app's own pages, such as an embedded site. */
  private static trust(event: IpcMainInvokeEvent): void {
    if (!MainWindow.serves(event.senderFrame?.url ?? "")) throw new Error(`The bridge answers the app's own pages, not ${event.senderFrame?.url}`);
  }

  private static broadcast(channel: string, state: unknown): void {
    for (const window of BrowserWindow.getAllWindows()) window.webContents.send(channel, state);
  }
}

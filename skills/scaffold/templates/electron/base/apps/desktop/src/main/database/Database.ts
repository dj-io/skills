import { join } from "node:path";
import type { SQLInputValue } from "node:sqlite";
import { utilityProcess, type UtilityProcess } from "electron";

import type { DatabaseReply } from "@desktop/main/database/databaseMessages";

/** A request waiting on its answer. */
type Pending = { resolve: (rows: unknown[]) => void; reject: (error: Error) => void };

/**
 * The app's SQLite database (Node's built-in `node:sqlite`, so there's no
 * native module to rebuild per platform). It runs in its own utility process,
 * so a slow query never stalls a window: main sends each statement there and
 * awaits its rows.
 */
export class Database {
  private readonly pending = new Map<number, Pending>();
  private nextId = 0;

  private constructor(private readonly worker: UtilityProcess) {
    worker.on("message", (reply: DatabaseReply) => this.settle(reply));
  }

  /** Starts the database process on the file at `path`, creating the file and bringing its schema up to date. */
  static open(path: string): Database {
    return new Database(utilityProcess.fork(join(import.meta.dirname, "databaseProcess.js"), [path], { serviceName: "database" }));
  }

  /** Runs one statement, `params` bound to its `?`s in order, and resolves to the rows it returns: none for a write. */
  query<Row>(sql: string, params: SQLInputValue[] = []): Promise<Row[]> {
    const id = this.nextId++;
    return new Promise<Row[]>((resolve, reject) => {
      this.pending.set(id, { resolve: resolve as (rows: unknown[]) => void, reject });
      this.worker.postMessage({ id, sql, params });
    });
  }

  /** Ends the database process. */
  close(): void {
    this.worker.kill();
  }

  private settle(reply: DatabaseReply): void {
    const pending = this.pending.get(reply.id);
    this.pending.delete(reply.id);
    if ("error" in reply) pending?.reject(new Error(reply.error));
    else pending?.resolve(reply.rows);
  }
}

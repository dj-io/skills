import { DatabaseSync } from "node:sqlite";

import type { DatabaseReply, DatabaseRequest } from "@desktop/main/database/databaseMessages";
import { migrations } from "@desktop/main/database/migrations";

const database = new DatabaseSync(process.argv[2]);
database.exec("pragma journal_mode = wal");
migrate();
process.parentPort.on("message", ({ data }) => process.parentPort.postMessage(answer(data as DatabaseRequest)));

/** Runs one statement and answers with its rows, or with why it failed. */
function answer({ id, sql, params }: DatabaseRequest): DatabaseReply {
  try {
    return { id, rows: database.prepare(sql).all(...params) };
  } catch (error) {
    return { id, error: error instanceof Error ? error.message : String(error) };
  }
}

/** Runs each migration the database hasn't, each in its own transaction with the version it brings the schema to. */
function migrate(): void {
  const { user_version: version } = database.prepare("pragma user_version").get() as { user_version: number };
  migrations.slice(version).forEach((statement, index) => {
    database.exec("begin");
    database.exec(statement);
    database.exec(`pragma user_version = ${version + index + 1}`);
    database.exec("commit");
  });
}

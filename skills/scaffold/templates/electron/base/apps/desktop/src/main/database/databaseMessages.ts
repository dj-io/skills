import type { SQLInputValue } from "node:sqlite";

/** A statement main asks the database process to run, with an id to match its answer. */
export type DatabaseRequest = { id: number; sql: string; params: SQLInputValue[] };

/** The database process's answer to one request: the rows the statement returned, or why it failed. */
export type DatabaseReply = { id: number; rows: unknown[] } | { id: number; error: string };

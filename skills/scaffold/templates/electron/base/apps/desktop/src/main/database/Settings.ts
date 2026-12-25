import type { Database } from "@desktop/main/database/Database";

/** The app's settings, one text value per key, kept in the database's `settings` table. */
export class Settings {
  /** @param database Where the settings are kept. */
  constructor(private readonly database: Database) {}

  /** The value kept under `key`, or undefined when there is none. */
  async get(key: string): Promise<string | undefined> {
    const [row] = await this.database.query<{ value: string }>("select value from settings where key = ?", [key]);
    return row?.value;
  }

  /** Keeps `value` under `key`, replacing any value already there. */
  async set(key: string, value: string): Promise<void> {
    await this.database.query("insert into settings (key, value) values (?, ?) on conflict (key) do update set value = excluded.value", [key, value]);
  }
}

/**
 * The database's schema, as the statements that build it, oldest first. The
 * database records how many have run (`pragma user_version`) and runs the
 * rest on open. Only ever append: an edited migration never reruns.
 */
export const migrations = ["create table settings (key text primary key, value text not null) strict"];

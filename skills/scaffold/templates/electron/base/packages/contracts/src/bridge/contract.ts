import type { z } from "zod";

/** One call a feature answers: the schema main parses the renderer's input with, and the schema of what it answers. */
export type CallSchema = { input: z.ZodType; output: z.ZodType };

/** What crosses between a feature in main and its views: its name, the shape of its state, and the calls it answers. */
export type Contract = { name: string; state: z.ZodType; calls: Record<string, CallSchema> };

/**
 * Declares a feature's contract. Main's entry class for the feature must
 * implement it, the preload exposes it, and the renderer mirrors its state:
 * none of them needs code of its own per call. Register it in `contracts.ts`.
 */
export function contract<const C extends Contract>(definition: C): C {
  return definition;
}

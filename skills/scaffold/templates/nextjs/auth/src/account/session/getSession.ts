import { getIronSession } from "iron-session";
import { cookies } from "next/headers";

import type { SessionData } from "@/account/session/SessionData";
import { sessionOptions } from "@/account/session/sessionOptions";

/**
 * The visitor's session, from its encrypted cookie: who is signed in, if
 * anyone. The one seam a gated page or route reads. It reads cookies, so a
 * page that calls it renders under `<Suspense>`.
 */
export async function getSession() {
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}

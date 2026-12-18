import { type NextRequest, NextResponse } from "next/server";

import { exchangeCode } from "@/account/oauth/exchangeCode";
import { fetchUser } from "@/account/oauth/fetchUser";
import { getSession } from "@/account/session/getSession";
import { routes } from "@/site/routes";

/**
 * Finishes a sign-in when the provider sends the visitor back: checks the
 * state matches the one the sign-in started with, trades the code for a
 * token, keeps the user in the session, and sends them home. A callback that
 * doesn't match a sign-in in progress answers 400.
 */
export async function finishSignIn(request: NextRequest): Promise<NextResponse> {
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const session = await getSession();
  const pending = session.pendingSignIn;
  if (!code || !pending || state !== pending.state) return NextResponse.json({ error: "Invalid OAuth callback" }, { status: 400 });
  const callback = new URL(routes.authCallback, request.nextUrl.origin).toString();
  session.user = await fetchUser(await exchangeCode(code, pending.verifier, callback));
  session.pendingSignIn = undefined;
  await session.save();
  return NextResponse.redirect(new URL(routes.home, request.nextUrl.origin));
}

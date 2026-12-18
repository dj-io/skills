import { type NextRequest, NextResponse } from "next/server";

import { createPkcePair } from "@/account/oauth/createPkcePair";
import { oauthConfig } from "@/account/oauth/oauthConfig";
import { getSession } from "@/account/session/getSession";
import { routes } from "@/site/routes";

/**
 * Starts a sign-in: keeps a PKCE verifier and a state in the session, then
 * sends the visitor to the provider, which sends them back to the callback.
 * The session is read first: reading its cookie is what keeps Next from
 * running this at build time, when the provider's settings aren't there.
 */
export async function startSignIn(request: NextRequest): Promise<NextResponse> {
  const session = await getSession();
  const config = oauthConfig();
  const { verifier, challenge } = await createPkcePair();
  const state = crypto.randomUUID();
  session.pendingSignIn = { state, verifier };
  await session.save();
  const url = new URL(config.authorizeUrl);
  url.search = new URLSearchParams({
    response_type: "code",
    client_id: config.clientId,
    redirect_uri: new URL(routes.authCallback, request.nextUrl.origin).toString(),
    scope: config.scope,
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  }).toString();
  return NextResponse.redirect(url);
}

import { oauthConfig } from "@/account/oauth/oauthConfig";
import type { SessionData } from "@/account/session/SessionData";

/**
 * The signed-in user, from the provider's userinfo endpoint. It reads OpenID
 * Connect claims (`sub`, `email`, `name`); for a provider that isn't OIDC,
 * such as GitHub, change the mapping here and nowhere else.
 */
export async function fetchUser(accessToken: string): Promise<NonNullable<SessionData["user"]>> {
  const response = await fetch(oauthConfig().userinfoUrl, {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Userinfo request failed: ${response.status}`);
  const claims = (await response.json()) as { sub: string; email?: string; name?: string };
  return { id: claims.sub, email: claims.email, name: claims.name };
}

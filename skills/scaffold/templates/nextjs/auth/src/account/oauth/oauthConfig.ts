/**
 * The OAuth provider's settings, from the environment, read when a sign-in
 * runs so a missing variable fails that request, not the build.
 */
export function oauthConfig() {
  return {
    clientId: required("OAUTH_CLIENT_ID"),
    clientSecret: required("OAUTH_CLIENT_SECRET"),
    authorizeUrl: required("OAUTH_AUTHORIZE_URL"),
    tokenUrl: required("OAUTH_TOKEN_URL"),
    userinfoUrl: required("OAUTH_USERINFO_URL"),
    scope: process.env.OAUTH_SCOPE ?? "openid email profile",
  };
}

/** The environment variable `name`, or a thrown error naming it. */
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. See .env.example.`);
  return value;
}

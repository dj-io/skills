/** What the encrypted session cookie holds: the signed-in user, and a sign-in that has left for the provider and not yet come back. */
export type SessionData = {
  user?: { id: string; email?: string; name?: string };
  pendingSignIn?: { state: string; verifier: string };
};

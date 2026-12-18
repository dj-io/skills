/** How many random bytes make a verifier: 32, which RFC 7636 recommends. */
const VERIFIER_BYTES = 32;

/** A random PKCE verifier and its S256 challenge (RFC 7636): the challenge goes to the provider, the verifier stays in the session. */
export async function createPkcePair(): Promise<{ verifier: string; challenge: string }> {
  const verifier = toBase64Url(crypto.getRandomValues(new Uint8Array(VERIFIER_BYTES)));
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  return { verifier, challenge: toBase64Url(new Uint8Array(digest)) };
}

/** Bytes as URL-safe base64 with no padding, as PKCE asks. */
function toBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64url");
}

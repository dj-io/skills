# Auth layer (Next.js)

iron-session cookie sessions, plus a provider-agnostic OAuth 2.0 authorization-code flow with PKCE, in the `account` feature module. It uses no auth library.

## Adds

```
src/account/session/   SessionData (type), sessionOptions, getSession: the one seam gated code reads
src/account/oauth/     oauthConfig, createPkcePair, exchangeCode, fetchUser
src/account/signIn/    startSignIn, finishSignIn, signOut: what the auth routes do
src/app/api/auth/      login (GET), callback (GET), logout (POST), each handing off in one statement
.env.example           SESSION_PASSWORD and OAUTH_* variables
```

It also adds `login` and `authCallback` to `src/site/routes.ts`, and a "Log in" link at the end of the header.

## Steps

1. `cp .env.example .env.local`, then set `SESSION_PASSWORD` in `.env.local` to the output of `openssl rand -base64 32`. This is a local dev value only. Never commit it.
2. If the request names a provider, fill in its `OAUTH_AUTHORIZE_URL`, `OAUTH_TOKEN_URL` and `OAUTH_USERINFO_URL` in `.env.local`. Leave the client ID and secret blank: those belong to the user.
3. `fetchUser` maps OpenID Connect claims (`sub`, `email`, `name`). For a provider that isn't OIDC, such as GitHub, change that mapping in `src/account/oauth/fetchUser.ts` only.
4. Read the session in server code with `getSession()`, under `<Suspense>`, since it reads cookies. Gate pages in the route or feature that needs it, not globally.

## Tell the user

- They need to add `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` to `.env.local`.
- They need to register `http://localhost:3000/api/auth/callback` as the redirect URI with the provider.

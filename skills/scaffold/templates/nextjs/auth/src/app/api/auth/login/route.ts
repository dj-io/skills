import type { NextRequest } from "next/server";

import { startSignIn } from "@/account/signIn/startSignIn";

/** Starts a sign-in, sending the visitor to the provider. */
export function GET(request: NextRequest) {
  return startSignIn(request);
}

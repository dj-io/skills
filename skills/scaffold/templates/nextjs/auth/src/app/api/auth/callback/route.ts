import type { NextRequest } from "next/server";

import { finishSignIn } from "@/account/signIn/finishSignIn";

/** Where the provider sends the visitor back, to finish the sign-in. */
export function GET(request: NextRequest) {
  return finishSignIn(request);
}

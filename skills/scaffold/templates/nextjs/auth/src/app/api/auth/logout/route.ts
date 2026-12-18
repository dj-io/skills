import type { NextRequest } from "next/server";

import { signOut } from "@/account/signIn/signOut";

/** Signs the visitor out. A POST, so a link or a prefetch can't. */
export function POST(request: NextRequest) {
  return signOut(request);
}

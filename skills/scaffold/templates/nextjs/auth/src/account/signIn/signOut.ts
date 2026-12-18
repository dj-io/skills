import { type NextRequest, NextResponse } from "next/server";

import { getSession } from "@/account/session/getSession";
import { routes } from "@/site/routes";

/** Ends the session, and sends the visitor home. 303, so the browser follows with a GET. */
export async function signOut(request: NextRequest): Promise<NextResponse> {
  const session = await getSession();
  session.destroy();
  return NextResponse.redirect(new URL(routes.home, request.nextUrl.origin), { status: 303 });
}

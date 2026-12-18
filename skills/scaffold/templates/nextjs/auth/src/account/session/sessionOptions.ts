import type { SessionOptions } from "iron-session";

/** The session cookie's settings. Its password, at least 32 characters, comes from `SESSION_PASSWORD`. */
export const sessionOptions: SessionOptions = {
  cookieName: "__APP_NAME__-session",
  password: process.env.SESSION_PASSWORD ?? "",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
  },
};

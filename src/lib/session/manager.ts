import { cookies } from "next/headers";
import { createSession, getSession } from "@/db/queries/sessions";
import { hashIP } from "@/lib/security/ip-hash";

const SESSION_COOKIE = "sid";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export interface SessionResult {
  sessionId: string;
  ipHash: string;
  isEphemeral: boolean;
}

export async function getOrCreateSession(
  ip: string,
  userAgent?: string
): Promise<SessionResult> {
  const ipHash = hashIP(ip);

  try {
    const cookieStore = await cookies();
    const existingId = cookieStore.get(SESSION_COOKIE)?.value;

    if (existingId) {
      const session = await getSession(existingId);
      if (session) {
        return { sessionId: session.id, ipHash, isEphemeral: false };
      }
    }

    const session = await createSession(ipHash, userAgent);

    cookieStore.set(SESSION_COOKIE, session.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    });

    return { sessionId: session.id, ipHash, isEphemeral: false };
  } catch {
    // Ephemeral fallback if DB is down
    return {
      sessionId: `ephemeral-${crypto.randomUUID()}`,
      ipHash,
      isEphemeral: true,
    };
  }
}

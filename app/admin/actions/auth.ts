"use server";

import { redirect } from "next/navigation";

import { createSession, destroySession, getAdminSession, verifyCredentials } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { clearRateLimit, hitRateLimit, readRateLimit } from "@/lib/rate-limit";
import { getClientKey } from "@/lib/request";

export type LoginState = { error: string };

/*
 * Login throttling (stored in MongoDB, so it survives restarts and applies
 * across server instances).
 *
 * - Each IP address gets 5 attempts in 15 minutes, then it is locked out
 *   until that window ends. A successful sign-in clears its counter.
 * - Every attempt is counted BEFORE the password is checked, in one atomic
 *   database update. Requests sent at the same moment therefore cannot all
 *   slip through on a stale count.
 * - Lockouts are per IP address, never per account, so an attacker cannot
 *   lock the real administrator out by guessing on purpose.
 * - If failures pile up from many addresses at once (a distributed attack),
 *   every address is cut down to a single failed attempt per window. Someone
 *   who enters the correct password is not affected.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS_PER_IP = 5;
const GLOBAL_FAILURES_BEFORE_STRICT = 30;
const GLOBAL_KEY = "login:all";

function lockedMessage(seconds: number) {
  const minutes = Math.max(1, Math.ceil(seconds / 60));
  return `Too many failed attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`;
}

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").slice(0, 320);
  const password = String(formData.get("password") ?? "").slice(0, 1024);

  let ipKey: string;
  let attempt: Awaited<ReturnType<typeof hitRateLimit>>;
  let allowed: number;
  try {
    ipKey = `login:ip:${await getClientKey()}`;
    const [counted, global] = await Promise.all([hitRateLimit(ipKey, WINDOW_MS), readRateLimit(GLOBAL_KEY)]);
    attempt = counted;
    allowed = global.count >= GLOBAL_FAILURES_BEFORE_STRICT ? 1 : MAX_ATTEMPTS_PER_IP;

    if (attempt.count > allowed) {
      // Logged once per lockout, not for every blocked request.
      if (attempt.count === allowed + 1) await logActivity("login.locked");
      return { error: lockedMessage(attempt.retryAfterSeconds) };
    }
  } catch {
    // Without the limiter we cannot protect the login, so refuse to try.
    return { error: "Sign-in is temporarily unavailable. Please try again in a moment." };
  }

  let valid = false;
  try {
    valid = await verifyCredentials(email, password);
  } catch {
    return { error: "Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH and SESSION_SECRET." };
  }

  if (!valid) {
    await hitRateLimit(GLOBAL_KEY, WINDOW_MS).catch(() => undefined);
    // Nothing typed into the form is logged — not even the email box, since
    // a password is sometimes typed there by mistake.
    await logActivity("login.failed");
    if (attempt.count >= allowed) return { error: lockedMessage(attempt.retryAfterSeconds) };
    return { error: "Incorrect email or password." };
  }

  try {
    await clearRateLimit(ipKey);
    await createSession(email.trim().toLowerCase());
  } catch {
    return { error: "Sign-in is temporarily unavailable. Please try again in a moment." };
  }
  await logActivity("login.success", { actor: email.trim().toLowerCase() });

  redirect("/admin");
}

export async function logout() {
  const session = await getAdminSession();
  await destroySession();
  if (session) await logActivity("logout", { actor: session.email });
  redirect("/admin/login");
}

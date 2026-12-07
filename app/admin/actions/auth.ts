"use server";

import { redirect } from "next/navigation";

import { createSession, destroySession, verifyCredentials } from "@/lib/auth";
import { clearRateLimit, hitRateLimit, readRateLimit } from "@/lib/rate-limit";
import { getClientKey } from "@/lib/request";

export type LoginState = { error: string };

/*
 * Login throttling (stored in MongoDB, so it survives restarts and applies
 * across server instances).
 *
 * - Each IP address may fail 5 times in 15 minutes, then it is locked out
 *   until that window ends.
 * - Lockouts are per IP address, never per account, so an attacker cannot
 *   lock the real administrator out by guessing on purpose.
 * - If failures pile up from many addresses at once (a distributed attack),
 *   every address is cut down to a single failed attempt per window. Someone
 *   who enters the correct password is not affected.
 */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES_PER_IP = 5;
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
  try {
    ipKey = `login:ip:${await getClientKey()}`;
    const [ip, global] = await Promise.all([readRateLimit(ipKey), readRateLimit(GLOBAL_KEY)]);
    const allowed = global.count >= GLOBAL_FAILURES_BEFORE_STRICT ? 1 : MAX_FAILURES_PER_IP;

    if (ip.count >= allowed) {
      return { error: lockedMessage(ip.retryAfterSeconds) };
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
    try {
      const [ip] = await Promise.all([hitRateLimit(ipKey, WINDOW_MS), hitRateLimit(GLOBAL_KEY, WINDOW_MS)]);
      if (ip.count >= MAX_FAILURES_PER_IP) return { error: lockedMessage(ip.retryAfterSeconds) };
    } catch {
      // The attempt is still rejected below.
    }
    return { error: "Incorrect email or password." };
  }

  try {
    await clearRateLimit(ipKey);
    await createSession(email.trim().toLowerCase());
  } catch {
    return { error: "Sign-in is temporarily unavailable. Please try again in a moment." };
  }

  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

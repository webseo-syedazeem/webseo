import { createHmac } from "node:crypto";

import { headers } from "next/headers";

/**
 * A stable, non-reversible identifier for the visitor's IP address, used as
 * a rate-limit key. The raw address is never stored.
 *
 * On Vercel the address is read from x-forwarded-for, which Vercel
 * overwrites with the real client address to prevent spoofing; x-real-ip
 * carries the same value. Headers a visitor could add themselves are not
 * consulted. Behind any other proxy, confirm it overwrites x-forwarded-for
 * before relying on this.
 */
export async function getClientKey() {
  const requestHeaders = await headers();
  const address =
    requestHeaders.get("x-forwarded-for")?.split(",")[0] ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  return createHmac("sha256", process.env.SESSION_SECRET ?? "webseo")
    .update(address.trim())
    .digest("base64url")
    .slice(0, 32);
}

/** True when a state-changing request was sent by a page on this site. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

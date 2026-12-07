import { createHmac } from "node:crypto";

import { headers } from "next/headers";

/**
 * A stable, non-reversible identifier for the visitor's IP address, used as
 * a rate-limit key. The raw address is never stored.
 *
 * Vercel sets these headers itself and overwrites anything the visitor
 * sends, so they can be trusted there. Behind a different proxy, make sure
 * it does the same before relying on this.
 */
export async function getClientKey() {
  const requestHeaders = await headers();
  const address =
    requestHeaders.get("x-vercel-forwarded-for")?.split(",")[0] ||
    requestHeaders.get("x-real-ip") ||
    requestHeaders.get("x-forwarded-for")?.split(",")[0] ||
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

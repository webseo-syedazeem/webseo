"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Turns a stored media path ("/media/…") into a complete address using the
 * origin the dashboard is open on. The browser's own location is used, not a
 * request header or a configured domain, so it cannot be spoofed and nothing
 * is hardcoded. Until the page has hydrated it returns the path unchanged.
 */
export function useMediaUrl(path: string) {
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => "");
  if (!path || !origin) return path;
  try {
    return new URL(path, `${origin}/`).href;
  } catch {
    return path;
  }
}

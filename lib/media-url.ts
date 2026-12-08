import { headers } from "next/headers";

import { siteConfig } from "@/config/site";

/**
 * The origins this website is reached on: the configured site URL and the
 * origin the current dashboard request came from. Server Actions only accept
 * requests whose Origin matches the host, so that header names this site.
 */
export async function getSiteOrigins() {
  const origins = new Set<string>();
  for (const value of [siteConfig.url, (await headers()).get("origin")]) {
    try {
      if (value) origins.add(new URL(value).origin);
    } catch {
      // Not a URL (for example "null"): ignore it.
    }
  }
  return [...origins];
}

const absoluteMediaUrl = /https?:\/\/[^\s/"'()<>]+(\/media\/[a-f0-9]{24})(?![\w/-])/g;

/**
 * The Media Library shows complete image URLs, which are handy to copy. When
 * one that points at this website is saved in a post or an SEO field, it is
 * stored as its path ("/media/…") instead, so saved content does not break
 * when the site moves to another domain. Every other URL is left untouched.
 */
export function toStoredMediaUrls(value: string, siteOrigins: readonly string[]) {
  return value.replace(absoluteMediaUrl, (url, path: string) => {
    try {
      return siteOrigins.includes(new URL(url).origin) ? path : url;
    } catch {
      return url;
    }
  });
}

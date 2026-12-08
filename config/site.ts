/**
 * Site-wide identity. SEO values here are the defaults — the dashboard
 * (Admin → Settings / Pages SEO) can override them without a code change.
 */
/**
 * The one public address of the site, used for canonical links, the sitemap,
 * robots.txt, Open Graph and structured data.
 *
 * 1. NEXT_PUBLIC_SITE_URL — set this when the custom domain goes live.
 * 2. Otherwise the production domain Vercel reports for the project.
 * 3. Otherwise the current deployment address (local builds).
 */
function resolveSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const url = configured || (vercel ? `https://${vercel}` : "https://webseo-pied.vercel.app");
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "WebSEO",
  url: resolveSiteUrl(),
  titleTemplate: "%s | WebSEO",
  defaultTitle: "WebSEO — Websites, Software, Mobile Apps & AI Solutions",
  defaultDescription:
    "WebSEO builds websites, custom software, mobile apps and AI solutions for startups, businesses and enterprises worldwide.",
  defaultOgImage: "/images/og-default.jpg",
  locale: "en_US",
} as const;

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

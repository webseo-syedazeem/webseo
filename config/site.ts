/**
 * Site-wide identity. SEO values here are the defaults — the dashboard
 * (Admin → Settings / Pages SEO) can override them without a code change.
 */
export const siteConfig = {
  name: "WebSEO",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webseo-ochre.vercel.app").replace(/\/$/, ""),
  titleTemplate: "%s | WebSEO",
  defaultTitle: "WebSEO — Websites, Software, Mobile Apps & AI Solutions",
  defaultDescription:
    "WebSEO builds websites, custom software, mobile apps and AI solutions for startups, businesses and enterprises worldwide.",
  defaultOgImage: "/images/home/hero-team.webp",
  locale: "en_US",
} as const;

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

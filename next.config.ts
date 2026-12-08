import type { NextConfig } from "next";

import { industries } from "./config/industries";
import { services } from "./config/services";

const isDev = process.env.NODE_ENV !== "production";

/*
 * Content Security Policy — sent as Report-Only for now. Nothing is blocked;
 * the browser only logs what would be. Once the console stays clean in
 * production, rename the header to "Content-Security-Policy" to enforce it.
 *
 * 'unsafe-inline' is needed because the pages are prerendered and cached, so
 * a per-request nonce cannot be added to Next.js's inline scripts.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
].join("; ");

/* Added by the CDN as response headers; they run no server code. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

/*
 * Service and industry pages come from a fixed list, so any other slug can be
 * answered with the prerendered 404 page at the routing layer — no page is
 * rendered and nothing is written to the cache for made-up URLs.
 */
/**
 * A path that matches no route. Rewriting to it gives the same response as any
 * other unknown URL: the prerendered 404 page with HTTP status 404. (Rewriting
 * to "/_not-found" itself is served with status 200 on Vercel.)
 */
const missingPath = "/__missing";

const unknownSlug = (slugs: readonly string[]) => `((?!(?:${slugs.join("|")})$)[^/]+)`;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // The dashboard must never be indexed or stored by shared caches.
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: `/services/:slug${unknownSlug(services.map((service) => service.slug))}`,
          destination: missingPath,
        },
        {
          source: `/industries/:slug${unknownSlug(industries.map((industry) => industry.slug))}`,
          destination: missingPath,
        },
        {
          // Blog slugs are always lowercase words joined by hyphens. Anything
          // else (".php", ".env", upper case…) cannot be a post.
          source: "/blog/:slug((?![a-z0-9]+(?:-[a-z0-9]+)*$)[^/]+)",
          destination: missingPath,
        },
        {
          // Uploaded images are addressed by a 24-character hex id. Anything
          // else cannot be an image, so it never reaches the database.
          source: "/media/:id((?![a-f0-9]{24}$)[^/]+)",
          destination: missingPath,
        },
        {
          // Slugs are at most 90 characters long.
          source: "/blog/:slug([^/]{91,})",
          destination: missingPath,
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

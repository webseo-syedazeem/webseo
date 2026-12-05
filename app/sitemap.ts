import type { MetadataRoute } from "next";

import { seoPages } from "@/config/pages";
import { absoluteUrl } from "@/config/site";
import { getPublishedPosts } from "@/lib/data/posts";
import { listPageSeoOverridesCached } from "@/lib/data/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, overrides] = await Promise.all([getPublishedPosts(), listPageSeoOverridesCached()]);

  const pages = seoPages
    .filter((page) => !overrides[page.path]?.noIndex)
    .map((page) => ({
      url: absoluteUrl(page.path),
      changeFrequency: (page.path === "/" || page.path === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: page.path === "/" ? 1 : page.group === "Main pages" ? 0.8 : 0.7,
      lastModified: overrides[page.path]?.updatedAt ?? undefined,
    }));

  const articles = posts
    .filter((post) => !post.seo.noIndex)
    .map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...pages, ...articles];
}

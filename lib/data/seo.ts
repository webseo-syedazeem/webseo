import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { getSeoPage } from "@/config/pages";
import { absoluteUrl } from "@/config/site";
import { getMongoDb } from "@/lib/mongodb";

import { getSiteSettings } from "./settings";

export const SEO_TAG = "page-seo";

export type PageSeoOverride = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  canonical: string;
  noIndex: boolean;
  updatedAt: string | null;
};

type PageSeoDocument = Omit<PageSeoOverride, "updatedAt"> & { updatedAt: Date };

function toOverride(doc: PageSeoDocument): PageSeoOverride {
  return {
    path: doc.path,
    title: doc.title ?? "",
    description: doc.description ?? "",
    keywords: doc.keywords ?? [],
    ogImage: doc.ogImage ?? "",
    canonical: doc.canonical ?? "",
    noIndex: Boolean(doc.noIndex),
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : null,
  };
}

async function collection() {
  const db = await getMongoDb();
  return db.collection<PageSeoDocument>("page_seo");
}

/** Dashboard: all saved overrides keyed by path. */
export async function listPageSeoOverrides() {
  const docs = await (await collection()).find({}).toArray();
  return new Map(docs.map((doc) => [doc.path, toOverride(doc)]));
}

export async function readPageSeoOverride(path: string) {
  const doc = await (await collection()).findOne({ path });
  return doc ? toOverride(doc) : null;
}

export async function savePageSeoOverride(input: Omit<PageSeoOverride, "updatedAt">) {
  await (await collection()).updateOne(
    { path: input.path },
    { $set: { ...input, updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function deletePageSeoOverride(path: string) {
  await (await collection()).deleteOne({ path });
}

/** Cached map of all overrides, for the sitemap. */
export async function listPageSeoOverridesCached(): Promise<Record<string, PageSeoOverride>> {
  "use cache";
  cacheTag(SEO_TAG);
  // Saving in the dashboard clears this tag at once, so a long life is safe.
  cacheLife("weeks");

  try {
    return Object.fromEntries(await listPageSeoOverrides());
  } catch {
    return {};
  }
}

async function getPageSeoOverride(path: string) {
  "use cache";
  cacheTag(SEO_TAG, `${SEO_TAG}:${path}`);
  // Saving in the dashboard clears this tag at once, so a long life is safe.
  cacheLife("weeks");

  try {
    return await readPageSeoOverride(path);
  } catch {
    return null;
  }
}

type MetadataInput = {
  path: string;
  /** Fallbacks when neither the dashboard nor config/pages.ts has a value. */
  title?: string;
  description?: string;
  keywords?: readonly string[];
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** For blog posts, whose SEO lives on the post itself. */
  override?: Partial<Pick<PageSeoOverride, "title" | "description" | "keywords" | "canonical" | "noIndex" | "ogImage">>;
};

function pick(...values: Array<string | undefined | null>) {
  return values.find((value) => value && value.trim().length > 0)?.trim() ?? "";
}

/**
 * Builds a page's Metadata: dashboard override → page defaults → site defaults.
 */
export async function buildMetadata(input: MetadataInput): Promise<Metadata> {
  const [settings, stored] = await Promise.all([
    getSiteSettings(),
    input.override ? Promise.resolve(null) : getPageSeoOverride(input.path),
  ]);
  const override = input.override ?? stored ?? {};
  const registry = getSeoPage(input.path);

  const title = pick(override.title, registry?.title, input.title, settings.defaultTitle);
  const description = pick(
    override.description,
    registry?.description,
    input.description,
    settings.defaultDescription,
  );
  const keywords =
    override.keywords && override.keywords.length > 0
      ? override.keywords
      : [...(registry?.keywords ?? input.keywords ?? settings.defaultKeywords)];
  const image = absoluteUrl(pick(override.ogImage, input.image, settings.defaultOgImage));
  const canonical = pick(override.canonical) || absoluteUrl(input.path);
  const noIndex = Boolean(override.noIndex);
  const isHome = input.path === "/";

  return {
    // The home page uses its full title; other pages use the site template.
    title: isHome ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: input.type ?? "website",
      url: canonical,
      siteName: settings.siteName,
      title,
      description,
      images: [{ url: image }],
      ...(input.type === "article"
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

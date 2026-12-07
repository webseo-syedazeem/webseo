import { ObjectId, type WithId } from "mongodb";
import { cacheLife, cacheTag } from "next/cache";

import { getMongoDb } from "@/lib/mongodb";
import { readingMinutes } from "@/lib/text";

export const POSTS_TAG = "posts";

export type PostStatus = "draft" | "published";

export type PostSeo = {
  title: string;
  description: string;
  keywords: string[];
  focusKeyword: string;
  canonical: string;
  noIndex: boolean;
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: string;
  tags: string[];
  author: string;
  status: PostStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  readingMinutes: number;
  seo: PostSeo;
};

export type PostInput = Omit<Post, "id" | "createdAt" | "updatedAt" | "readingMinutes">;

type PostDocument = Omit<Post, "id" | "publishedAt" | "createdAt" | "updatedAt" | "readingMinutes"> & {
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

function toPost(doc: WithId<PostDocument>): Post {
  return {
    id: doc._id.toHexString(),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt ?? "",
    content: doc.content ?? "",
    coverImage: doc.coverImage ?? "",
    coverAlt: doc.coverAlt ?? "",
    category: doc.category ?? "",
    tags: doc.tags ?? [],
    author: doc.author ?? "",
    status: doc.status,
    publishedAt: doc.publishedAt ? doc.publishedAt.toISOString() : null,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
    readingMinutes: readingMinutes(doc.content ?? ""),
    seo: {
      title: doc.seo?.title ?? "",
      description: doc.seo?.description ?? "",
      keywords: doc.seo?.keywords ?? [],
      focusKeyword: doc.seo?.focusKeyword ?? "",
      canonical: doc.seo?.canonical ?? "",
      noIndex: Boolean(doc.seo?.noIndex),
    },
  };
}

async function collection() {
  const db = await getMongoDb();
  return db.collection<PostDocument>("posts");
}

const publishedFilter = () => ({
  status: "published" as const,
  publishedAt: { $lte: new Date() },
});

/* ---------------------------- Public (cached) ---------------------------- */

export async function getPublishedPosts(): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  try {
    const docs = await (await collection())
      .find(publishedFilter())
      .sort({ publishedAt: -1 })
      .toArray();
    return docs.map(toPost);
  } catch {
    return [];
  }
}

/**
 * Slugs of every published post, in one small cached list. Pages check a
 * requested slug against it first, so a made-up URL is answered without a
 * database query and without its own cache entry. Publishing, editing or
 * deleting a post clears the list at once (same tag as the posts).
 */
export async function getPublishedSlugs(): Promise<string[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");

  const docs = await (await collection())
    .find(publishedFilter(), { projection: { slug: 1 } })
    .toArray();
  return docs.map((doc) => doc.slug);
}

/** A published post, or null. Unknown slugs never reach the database. */
export async function findPublishedPost(slug: string): Promise<Post | null> {
  let slugs: string[];
  try {
    slugs = await getPublishedSlugs();
  } catch {
    // If the list can't be loaded, fall back to looking the post up directly.
    return getPublishedPostBySlug(slug);
  }
  return slugs.includes(slug) ? getPublishedPostBySlug(slug) : null;
}

export async function getPublishedPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheTag(POSTS_TAG, `${POSTS_TAG}:${slug}`);
  cacheLife("hours");

  try {
    const doc = await (await collection()).findOne({ slug, ...publishedFilter() });
    return doc ? toPost(doc) : null;
  } catch {
    return null;
  }
}

/* ------------------------- Dashboard (uncached) ------------------------- */

export async function listAllPosts() {
  const docs = await (await collection()).find({}).sort({ updatedAt: -1 }).toArray();
  return docs.map(toPost);
}

export async function getPostById(id: string) {
  if (!ObjectId.isValid(id)) return null;
  const doc = await (await collection()).findOne({ _id: new ObjectId(id) });
  return doc ? toPost(doc) : null;
}

export async function isSlugTaken(slug: string, exceptId?: string) {
  const filter: Record<string, unknown> = { slug };
  if (exceptId && ObjectId.isValid(exceptId)) {
    filter._id = { $ne: new ObjectId(exceptId) };
  }
  return (await (await collection()).countDocuments(filter)) > 0;
}

function toDocumentFields(input: PostInput) {
  return {
    ...input,
    publishedAt: input.publishedAt ? new Date(input.publishedAt) : null,
  };
}

export async function createPost(input: PostInput) {
  const now = new Date();
  const result = await (await collection()).insertOne({
    ...toDocumentFields(input),
    createdAt: now,
    updatedAt: now,
  });
  return result.insertedId.toHexString();
}

export async function updatePost(id: string, input: PostInput) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...toDocumentFields(input), updatedAt: new Date() } },
  );
}

export async function deletePost(id: string) {
  if (!ObjectId.isValid(id)) return null;
  const posts = await collection();
  const doc = await posts.findOneAndDelete({ _id: new ObjectId(id) });
  return doc ? doc.slug : null;
}

export async function getPostStats() {
  const posts = await collection();
  const [published, drafts] = await Promise.all([
    posts.countDocuments({ status: "published" }),
    posts.countDocuments({ status: "draft" }),
  ]);
  return { published, drafts, total: published + drafts };
}

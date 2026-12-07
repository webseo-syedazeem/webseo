import type { CreateIndexesOptions, IndexSpecification } from "mongodb";

import { getMongoDb } from "@/lib/mongodb";

declare global {
  var mongodbIndexesPromise: Promise<void> | undefined;
}

const indexes: Array<[collection: string, keys: IndexSpecification, options: CreateIndexesOptions]> = [
  ["posts", { slug: 1 }, { name: "slug_unique", unique: true }],
  ["posts", { status: 1, publishedAt: -1 }, { name: "status_publishedAt" }],
  ["posts", { updatedAt: -1 }, { name: "updatedAt" }],
  ["page_seo", { path: 1 }, { name: "path_unique", unique: true }],
  ["leads", { createdAt: -1 }, { name: "createdAt" }],
  ["leads", { status: 1, createdAt: -1 }, { name: "status_createdAt" }],
  ["media", { createdAt: -1 }, { name: "createdAt" }],
  // TTL indexes: MongoDB removes expired documents by itself.
  ["rate_limits", { expiresAt: 1 }, { name: "expiresAt_ttl", expireAfterSeconds: 0 }],
  ["admin_sessions", { expiresAt: 1 }, { name: "expiresAt_ttl", expireAfterSeconds: 0 }],
  // Activity log: newest first, removed after 180 days.
  ["admin_activity", { createdAt: -1 }, { name: "createdAt_ttl", expireAfterSeconds: 180 * 24 * 60 * 60 }],
];

async function createIndexes() {
  const db = await getMongoDb();

  for (const [collection, keys, options] of indexes) {
    try {
      // Creating an index that already exists is a no-op.
      await db.collection(collection).createIndex(keys, options);
    } catch (error) {
      // Never block the request: a failed index (for example a unique index
      // over existing duplicates) is reported and the app keeps working.
      console.warn(`[db] could not create index ${collection}.${options.name}:`, (error as Error).message);
    }
  }
}

/**
 * Makes sure the required indexes exist. Runs once per server instance and
 * only from write paths (login, contact form), never from public page reads.
 */
export function ensureIndexes() {
  if (!globalThis.mongodbIndexesPromise) {
    globalThis.mongodbIndexesPromise = createIndexes().catch(() => {
      globalThis.mongodbIndexesPromise = undefined;
    });
  }
  return globalThis.mongodbIndexesPromise;
}

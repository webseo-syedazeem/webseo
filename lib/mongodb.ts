import { MongoClient, type Db } from "mongodb";

declare global {
  var mongodbClientPromise: Promise<MongoClient> | undefined;
}

/**
 * Returns the shared MongoDB connection. The connection is created lazily so
 * builds and pages that never touch the database don't need MONGODB_URI.
 */
export async function getMongoDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!globalThis.mongodbClientPromise) {
    globalThis.mongodbClientPromise = new MongoClient(uri).connect();
    globalThis.mongodbClientPromise.catch(() => {
      // Allow the next call to retry after a failed connection.
      globalThis.mongodbClientPromise = undefined;
    });
  }

  const client = await globalThis.mongodbClientPromise;
  return client.db(process.env.MONGODB_DB ?? "webseo");
}

import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is not configured");
}

const databaseName = process.env.MONGODB_DB ?? "webseo";

declare global {
  var mongodbClientPromise: Promise<MongoClient> | undefined;
}

const clientPromise =
  globalThis.mongodbClientPromise ?? new MongoClient(uri).connect();

if (process.env.NODE_ENV !== "production") {
  globalThis.mongodbClientPromise = clientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(databaseName);
}

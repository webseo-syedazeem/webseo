import { Binary, ObjectId } from "mongodb";

import { cleanFileName, type ImageType } from "@/lib/media-types";
import { getMongoDb } from "@/lib/mongodb";

export const MEDIA_TAG = "media";
export const mediaTag = (id: string) => `${MEDIA_TAG}:${id}`;

export type MediaItem = {
  id: string;
  url: string;
  name: string;
  contentType: string;
  size: number;
  createdAt: string;
};

type MediaDocument = {
  name: string;
  contentType: string;
  size: number;
  data: Binary;
  createdAt: Date;
};

async function collection() {
  const db = await getMongoDb();
  return db.collection<MediaDocument>("media");
}

/** Media ids are MongoDB ObjectIds written as 24 lowercase hex characters. */
export function isMediaId(id: string) {
  return /^[a-f0-9]{24}$/.test(id);
}

/**
 * The address stored in posts and SEO fields. It is relative on purpose, so
 * saved content keeps working when the site moves to another domain.
 */
export function mediaUrl(id: string) {
  return `/media/${id}`;
}

/** `contentType` must come from detectImageType(), not from the browser. */
export async function saveMedia(bytes: Buffer, name: string, contentType: ImageType) {
  const result = await (await collection()).insertOne({
    name: cleanFileName(name),
    contentType,
    size: bytes.byteLength,
    data: new Binary(bytes),
    createdAt: new Date(),
  });
  return result.insertedId.toHexString();
}

export async function getMediaFile(id: string) {
  if (!isMediaId(id)) return null;
  return (await collection()).findOne({ _id: new ObjectId(id) });
}

export async function listMedia(): Promise<MediaItem[]> {
  const docs = await (await collection())
    .find({}, { projection: { data: 0 } })
    .sort({ createdAt: -1 })
    .limit(200)
    .toArray();

  return docs.map((doc) => ({
    id: doc._id.toHexString(),
    url: mediaUrl(doc._id.toHexString()),
    name: doc.name,
    contentType: doc.contentType,
    size: doc.size,
    createdAt: doc.createdAt.toISOString(),
  }));
}

/**
 * Deletes one image in a single database call.
 * Returns the file name of the deleted image, or null when there was none.
 */
export async function deleteMedia(id: string) {
  if (!isMediaId(id)) return null;
  const deleted = await (await collection()).findOneAndDelete(
    { _id: new ObjectId(id) },
    { projection: { name: 1 } },
  );
  return deleted ? deleted.name : null;
}

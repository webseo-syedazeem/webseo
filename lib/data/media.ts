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
  if (!ObjectId.isValid(id)) return null;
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

export async function deleteMedia(id: string) {
  if (!ObjectId.isValid(id)) return;
  await (await collection()).deleteOne({ _id: new ObjectId(id) });
}

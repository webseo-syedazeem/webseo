import { cacheLife, cacheTag } from "next/cache";

import { getMediaFile, isMediaId, mediaTag } from "@/lib/data/media";

/** Lets the route build before any image has been uploaded. */
export function generateStaticParams() {
  return [{ id: "placeholder" }];
}

/**
 * Reads an image once and keeps the result cached under its own tag, so the
 * response can be served by the CDN without running this code or touching the
 * database. Deleting the image in the dashboard clears that tag: the next
 * request gets a 404 instead of a stale copy.
 *
 * A database error is thrown, not cached, so an outage is never remembered
 * as "this image does not exist".
 */
async function loadMedia(idPromise: Promise<string>) {
  "use cache";
  const id = await idPromise;
  cacheTag(mediaTag(id));

  const file = isMediaId(id) ? await getMediaFile(id) : null;
  if (!file) {
    // A missing image is re-checked soon.
    cacheLife("minutes");
    return null;
  }

  // An uploaded image never changes; it is only ever deleted (see the tag).
  cacheLife("max");
  return {
    contentType: file.contentType,
    // Cached values must be serializable, so the bytes travel as base64.
    data: Buffer.from(file.data.buffer).toString("base64"),
  };
}

/** Serves images uploaded from the dashboard (stored in MongoDB). Public: no sign-in. */
export async function GET(_request: Request, { params }: RouteContext<"/media/[id]">) {
  const file = await loadMedia(params.then((value) => value.id));

  if (!file) {
    return new Response("Not found", { status: 404, headers: { "X-Content-Type-Options": "nosniff" } });
  }

  const body = Buffer.from(file.data, "base64");
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": file.contentType,
      "Content-Length": String(body.byteLength),
      "Content-Disposition": "inline",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

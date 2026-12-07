import { cacheLife, cacheTag } from "next/cache";

import { getMediaFile, mediaTag } from "@/lib/data/media";

/** Lets the route build before any image has been uploaded. */
export function generateStaticParams() {
  return [{ id: "placeholder" }];
}

/**
 * Reads an image once and keeps the result cached under its own tag.
 * Deleting the image in the dashboard clears that tag, so the next request
 * gets a 404 instead of a stale copy.
 */
async function loadMedia(idPromise: Promise<string>) {
  "use cache";
  const id = await idPromise;
  cacheTag(mediaTag(id));

  const file = await getMediaFile(id).catch(() => null);
  if (!file) {
    // A missing image is re-checked soon.
    cacheLife("minutes");
    return null;
  }

  // Deleting an image clears this entry straight away. The one-day refresh is
  // a safety net: even if a purge were ever missed, a deleted image could not
  // be served for longer than that.
  cacheLife("days");
  return {
    contentType: file.contentType,
    data: Buffer.from(file.data.buffer).toString("base64"),
  };
}

/** Serves images uploaded from the dashboard (stored in MongoDB). */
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
      "X-Content-Type-Options": "nosniff",
      // Uploaded files are data, never documents.
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}

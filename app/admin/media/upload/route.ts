import { getAdminSession } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { mediaUrl, saveMedia } from "@/lib/data/media";
import { cleanFileName, detectImageType, maxImageBytes, maxUploadRequestBytes } from "@/lib/media-types";
import { isSameOrigin } from "@/lib/request";

export type UploadResult = { status: "success" | "error"; message: string; url?: string };

function reply(status: number, body: UploadResult) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

/**
 * Image upload for the dashboard. It is a Route Handler (not a Server Action)
 * so the request can be refused from its headers alone — wrong origin, not
 * signed in, or too large — before any of the body is read.
 */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return reply(403, { status: "error", message: "Upload refused." });
  }

  const session = await getAdminSession();
  if (!session) {
    return reply(401, { status: "error", message: "Your session has ended. Sign in again." });
  }

  const length = Number(request.headers.get("content-length"));
  if (!Number.isFinite(length) || length <= 0) {
    return reply(411, { status: "error", message: "Choose an image to upload." });
  }
  if (length > maxUploadRequestBytes) {
    return reply(413, { status: "error", message: "Images must be 3 MB or smaller. Compress it and try again." });
  }

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return reply(400, { status: "error", message: "Upload failed. Try again." });
  }

  if (!(file instanceof File) || file.size === 0) {
    return reply(400, { status: "error", message: "Choose an image to upload." });
  }
  if (file.size > maxImageBytes) {
    return reply(413, { status: "error", message: "Images must be 3 MB or smaller. Compress it and try again." });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const contentType = detectImageType(bytes);
  if (!contentType) {
    return reply(415, { status: "error", message: "Only JPG, PNG, WebP, GIF or AVIF images are allowed." });
  }

  try {
    const id = await saveMedia(bytes, file.name, contentType);
    await logActivity("media.uploaded", { actor: session.email, target: mediaUrl(id), detail: `${cleanFileName(file.name)} (${contentType})` });
    return reply(200, { status: "success", message: "Image uploaded.", url: mediaUrl(id) });
  } catch {
    return reply(500, { status: "error", message: "Upload failed. Check the database connection." });
  }
}

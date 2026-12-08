"use server";

import { refresh, updateTag } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { deleteMedia, isMediaId, mediaTag, mediaUrl } from "@/lib/data/media";

export type RemoveMediaState = { status: "idle" | "error"; message: string };

export async function removeMedia(_previous: RemoveMediaState, formData: FormData): Promise<RemoveMediaState> {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isMediaId(id)) return { status: "error", message: "Unknown image." };

  let name: string | null;
  try {
    name = await deleteMedia(id);
  } catch {
    return { status: "error", message: "Could not delete the image. Check the database connection and try again." };
  }

  // Drop the cached copy so the public URL answers 404 at once, then reload
  // the library. Both also run when the image was already gone.
  updateTag(mediaTag(id));
  if (name) await logActivity("media.deleted", { actor: session.email, target: mediaUrl(id), detail: name });
  refresh();
  return { status: "idle", message: "" };
}

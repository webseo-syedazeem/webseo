"use server";

import { refresh, updateTag } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { deleteMedia, mediaTag } from "@/lib/data/media";

export async function removeMedia(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "").slice(0, 24);
  await deleteMedia(id);
  // Drop the cached copy so the deleted image stops being served at once.
  updateTag(mediaTag(id));
  await logActivity("media.deleted", { actor: session.email, target: `/media/${id}` });
  refresh();
}

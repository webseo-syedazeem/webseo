"use server";

import { refresh, updateTag } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { deleteMedia, mediaTag } from "@/lib/data/media";

export async function removeMedia(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await deleteMedia(id);
  // Drop the cached copy so the deleted image stops being served at once.
  updateTag(mediaTag(id));
  refresh();
}

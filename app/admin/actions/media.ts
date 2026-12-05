"use server";

import { refresh } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { allowedImageTypes, deleteMedia, maxImageBytes, mediaUrl, saveMedia } from "@/lib/data/media";

export type UploadState = { status: "idle" | "success" | "error"; message: string; url?: string };

export async function uploadImage(_previous: UploadState, formData: FormData): Promise<UploadState> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { status: "error", message: "Choose an image to upload." };
  }
  if (!(allowedImageTypes as readonly string[]).includes(file.type)) {
    return { status: "error", message: "Only JPG, PNG, WebP, GIF or AVIF images are allowed." };
  }
  if (file.size > maxImageBytes) {
    return { status: "error", message: "Images must be 3 MB or smaller. Compress it and try again." };
  }

  try {
    const id = await saveMedia(file);
    refresh();
    return { status: "success", message: "Image uploaded.", url: mediaUrl(id) };
  } catch {
    return { status: "error", message: "Upload failed. Check the database connection." };
  }
}

export async function removeMedia(formData: FormData) {
  await requireAdmin();
  await deleteMedia(String(formData.get("id") ?? ""));
  refresh();
}

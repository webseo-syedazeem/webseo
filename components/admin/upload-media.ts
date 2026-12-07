import type { UploadResult } from "@/app/admin/media/upload/route";
import { maxImageBytes } from "@/lib/media-types";

/** Sends one image to the dashboard upload endpoint (browser only). */
export async function uploadMedia(file: File): Promise<UploadResult> {
  if (file.size === 0) {
    return { status: "error", message: "Choose an image to upload." };
  }
  if (file.size > maxImageBytes) {
    return { status: "error", message: "Images must be 3 MB or smaller. Compress it and try again." };
  }

  try {
    const body = new FormData();
    body.set("file", file);
    const response = await fetch("/admin/media/upload", { method: "POST", body });
    return (await response.json()) as UploadResult;
  } catch {
    return { status: "error", message: "Upload failed. Check your connection and try again." };
  }
}

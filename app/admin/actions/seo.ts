"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { getSeoPage } from "@/config/pages";
import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { getSiteOrigins, toStoredMediaUrls } from "@/lib/media-url";
import { deletePageSeoOverride, savePageSeoOverride, SEO_TAG } from "@/lib/data/seo";

export type SeoFormState = { status: "idle" | "error"; message: string };

function text(formData: FormData, name: string, max = 500) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function savePageSeo(_previous: SeoFormState, formData: FormData): Promise<SeoFormState> {
  const session = await requireAdmin();

  const path = text(formData, "path", 200);
  if (!getSeoPage(path)) return { status: "error", message: "Unknown page." };

  const canonical = text(formData, "canonical");
  if (canonical && !/^https?:\/\//.test(canonical)) {
    return { status: "error", message: "Canonical URL must start with https://" };
  }

  try {
    await savePageSeoOverride({
      path,
      title: text(formData, "title", 120),
      description: text(formData, "description", 320),
      keywords: text(formData, "keywords")
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean)
        .slice(0, 20),
      ogImage: toStoredMediaUrls(text(formData, "ogImage"), await getSiteOrigins()),
      canonical,
      noIndex: formData.get("noIndex") === "on",
    });
  } catch {
    return { status: "error", message: "Could not save. Check the database connection and try again." };
  }

  updateTag(SEO_TAG);
  updateTag(`${SEO_TAG}:${path}`);
  await logActivity("seo.updated", { actor: session.email, target: path });
  redirect(`/admin/seo/edit?path=${encodeURIComponent(path)}&saved=1`);
}

export async function resetPageSeo(formData: FormData) {
  const session = await requireAdmin();
  const path = String(formData.get("path") ?? "").slice(0, 200);
  await deletePageSeoOverride(path);
  updateTag(SEO_TAG);
  updateTag(`${SEO_TAG}:${path}`);
  await logActivity("seo.reset", { actor: session.email, target: path });
  redirect(`/admin/seo/edit?path=${encodeURIComponent(path)}&reset=1`);
}

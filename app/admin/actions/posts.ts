"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import {
  createPost,
  deletePost,
  getPostById,
  isSlugTaken,
  POSTS_TAG,
  updatePost,
  type PostInput,
} from "@/lib/data/posts";
import { slugify } from "@/lib/markdown";
import { getSiteOrigins, toStoredMediaUrls } from "@/lib/media-url";

export type PostFormState = {
  status: "idle" | "error";
  message: string;
  errors?: Partial<Record<"title" | "slug" | "content" | "publishedAt", string>>;
};

function text(formData: FormData, name: string, max = 300) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

function list(value: string) {
  return [...new Set(value.split(",").map((item) => item.trim()).filter(Boolean))].slice(0, 20);
}

function refreshPostCaches(...slugs: string[]) {
  updateTag(POSTS_TAG);
  for (const slug of slugs) updateTag(`${POSTS_TAG}:${slug}`);
}

export async function savePost(_previous: PostFormState, formData: FormData): Promise<PostFormState> {
  const session = await requireAdmin();

  const id = text(formData, "id", 40);
  const title = text(formData, "title", 200);
  const slug = slugify(text(formData, "slug", 120) || title);
  const intent = text(formData, "intent", 20);
  const status = intent === "publish" ? "published" : intent === "draft" ? "draft" : text(formData, "status", 20) === "published" ? "published" : "draft";
  const publishedAtRaw = text(formData, "publishedAt", 40);
  const siteOrigins = await getSiteOrigins();
  const content = toStoredMediaUrls(String(formData.get("content") ?? "").slice(0, 200_000), siteOrigins);

  const errors: PostFormState["errors"] = {};
  if (title.length < 3) errors.title = "Title must be at least 3 characters.";
  if (!slug) errors.slug = "Slug is required.";
  if (status === "published" && content.trim().length < 50) {
    errors.content = "Published posts need at least 50 characters of content.";
  }

  let publishedAt: string | null = null;
  if (publishedAtRaw) {
    const date = new Date(publishedAtRaw);
    if (Number.isNaN(date.getTime())) errors.publishedAt = "Invalid date.";
    else publishedAt = date.toISOString();
  }
  if (status === "published" && !publishedAt) publishedAt = new Date().toISOString();

  if (Object.keys(errors).length === 0 && (await isSlugTaken(slug, id || undefined))) {
    errors.slug = "Another post already uses this slug.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  const input: PostInput = {
    title,
    slug,
    excerpt: text(formData, "excerpt", 400),
    content,
    coverImage: toStoredMediaUrls(text(formData, "coverImage", 500), siteOrigins),
    coverAlt: text(formData, "coverAlt", 200),
    category: text(formData, "category", 80),
    tags: list(text(formData, "tags", 400)),
    author: text(formData, "author", 120),
    status,
    publishedAt,
    seo: {
      title: text(formData, "seoTitle", 120),
      description: text(formData, "seoDescription", 320),
      keywords: list(text(formData, "seoKeywords", 400)),
      focusKeyword: text(formData, "focusKeyword", 80),
      canonical: text(formData, "canonical", 500),
      noIndex: formData.get("noIndex") === "on",
    },
  };

  let savedId = id;
  try {
    if (id) {
      const previous = await getPostById(id);
      if (!previous) return { status: "error", message: "This post no longer exists." };
      await updatePost(id, input);
      refreshPostCaches(slug, previous.slug);
      const wasPublished = previous.status === "published";
      await logActivity(
        status === "published" && !wasPublished ? "post.published" : status !== "published" && wasPublished ? "post.unpublished" : "post.updated",
        { actor: session.email, target: `/blog/${slug}`, detail: title },
      );
    } else {
      savedId = await createPost(input);
      refreshPostCaches(slug);
      await logActivity(status === "published" ? "post.published" : "post.created", {
        actor: session.email,
        target: `/blog/${slug}`,
        detail: title,
      });
    }
  } catch {
    return { status: "error", message: "Could not save the post. Check the database connection and try again." };
  }

  redirect(`/admin/blogs/edit?id=${savedId}&saved=1`);
}

export async function removePost(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const slug = await deletePost(id);
  if (slug) {
    refreshPostCaches(slug);
    await logActivity("post.deleted", { actor: session.email, target: `/blog/${slug}` });
  }
  redirect("/admin/blogs?deleted=1");
}

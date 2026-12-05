import Link from "next/link";

import { removePost } from "@/app/admin/actions/posts";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { PostEditor } from "@/components/admin/post-editor";
import { DbError, EmptyState, PageHeader } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { buttonStyles } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { requireAdmin } from "@/lib/auth";
import { getPostById, listAllPosts, type Post } from "@/lib/data/posts";

export const metadata = { title: "Edit Post" };

export default async function EditPostPage({ searchParams }: PageProps<"/admin/blogs/edit">) {
  await requireAdmin();
  const params = await searchParams;
  const id = typeof params.id === "string" ? params.id : "";

  let post: Post | null = null;
  let categories: string[] = [];
  let failed = false;
  try {
    [post, categories] = await Promise.all([
      getPostById(id),
      listAllPosts().then((posts) => [...new Set(posts.map((item) => item.category).filter(Boolean))]),
    ]);
  } catch {
    failed = true;
  }

  return (
    <>
      <PageHeader
        actions={
          <>
            <Link className={buttonStyles({ variant: "outline" })} href="/admin/blogs">
              Back to posts
            </Link>
            {post ? (
              <form action={removePost}>
                <input name="id" type="hidden" value={post.id} />
                <ConfirmButton
                  className={buttonStyles({ variant: "subtle" })}
                  message={`Delete "${post.title}"? This cannot be undone.`}
                >
                  <FeatureIcon name="trash" />
                  Delete
                </ConfirmButton>
              </form>
            ) : null}
          </>
        }
        eyebrow="Blog"
        title="Edit Post"
      />

      {params.saved ? (
        <p className="notice notice-success" role="status" style={{ marginBottom: "var(--space-4)" }}>
          Post saved{post?.status === "published" ? " and live on the website" : " as a draft"}.
        </p>
      ) : null}

      {failed ? (
        <DbError />
      ) : post ? (
        <PostEditor categories={categories} key={post.updatedAt} post={post} siteUrl={siteConfig.url} />
      ) : (
        <EmptyState
          action={
            <Link className={buttonStyles({ size: "sm" })} href="/admin/blogs">
              Back to posts
            </Link>
          }
          description="It may have been deleted."
          title="Post not found"
        />
      )}
    </>
  );
}

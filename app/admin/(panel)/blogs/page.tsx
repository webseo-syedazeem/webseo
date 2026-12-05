import Link from "next/link";

import { removePost } from "@/app/admin/actions/posts";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Card, DbError, EmptyState, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { buttonStyles } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { listAllPosts, type Post } from "@/lib/data/posts";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Blog Posts" };

const filters = [
  { value: "all", label: "All" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Drafts" },
] as const;

export default async function BlogsPage({ searchParams }: PageProps<"/admin/blogs">) {
  await requireAdmin();
  const params = await searchParams;
  const status = typeof params.status === "string" ? params.status : "all";

  let posts: Post[] | null = null;
  try {
    posts = await listAllPosts();
  } catch {
    posts = null;
  }

  const visible = posts?.filter((post) => status === "all" || post.status === status) ?? [];

  return (
    <>
      <PageHeader
        actions={
          <Link className={buttonStyles()} href="/admin/blogs/new">
            <FeatureIcon name="pen" />
            New Post
          </Link>
        }
        description="Write, edit and publish articles. Each post has its own SEO settings."
        eyebrow="Content"
        title="Blog Posts"
      />

      {params.deleted ? (
        <p className="notice notice-success" style={{ marginBottom: "var(--space-4)" }}>
          Post deleted.
        </p>
      ) : null}

      {!posts ? (
        <DbError />
      ) : (
        <>
          <div className={styles.filters}>
            {filters.map((filter) => {
              const count =
                filter.value === "all" ? posts.length : posts.filter((post) => post.status === filter.value).length;
              return (
                <Link
                  className={`${styles.filterLink} ${status === filter.value ? styles.filterLinkActive : ""}`}
                  href={filter.value === "all" ? "/admin/blogs" : `/admin/blogs?status=${filter.value}`}
                  key={filter.value}
                >
                  {filter.label} ({count})
                </Link>
              );
            })}
          </div>

          <Card bodyless>
            {visible.length === 0 ? (
              <EmptyState
                action={
                  <Link className={buttonStyles({ size: "sm" })} href="/admin/blogs/new">
                    Create a post
                  </Link>
                }
                description="Nothing here yet."
                title="No posts found"
              />
            ) : (
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Published</th>
                      <th>SEO</th>
                      <th aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((post) => {
                      const seoReady = Boolean((post.seo.title || post.title) && (post.seo.description || post.excerpt));
                      return (
                        <tr key={post.id}>
                          <td>
                            <span className={styles.cellTitle}>
                              <Link href={`/admin/blogs/edit?id=${post.id}`}>{post.title}</Link>
                            </span>
                            <span className={styles.cellSub}>/blog/{post.slug}</span>
                          </td>
                          <td>{post.category || "—"}</td>
                          <td>
                            <span className={`badge ${post.status === "published" ? "badge-success" : "badge-neutral"}`}>
                              {post.status === "published" ? "Published" : "Draft"}
                            </span>
                          </td>
                          <td>{post.publishedAt ? formatDate(post.publishedAt) : "—"}</td>
                          <td>
                            <span className={`badge ${seoReady ? "badge-success" : "badge-brand"}`}>
                              {seoReady ? "Ready" : "Needs work"}
                            </span>
                          </td>
                          <td>
                            <div className={styles.rowActions}>
                              {post.status === "published" ? (
                                <a
                                  aria-label={`View ${post.title}`}
                                  className={styles.iconButton}
                                  href={`/blog/${post.slug}`}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  <FeatureIcon name="eye" />
                                </a>
                              ) : null}
                              <Link
                                aria-label={`Edit ${post.title}`}
                                className={styles.iconButton}
                                href={`/admin/blogs/edit?id=${post.id}`}
                              >
                                <FeatureIcon name="pen" />
                              </Link>
                              <form action={removePost}>
                                <input name="id" type="hidden" value={post.id} />
                                <ConfirmButton
                                  aria-label={`Delete ${post.title}`}
                                  className={`${styles.iconButton} ${styles.dangerButton}`}
                                  message={`Delete "${post.title}"? This cannot be undone.`}
                                >
                                  <FeatureIcon name="trash" />
                                </ConfirmButton>
                              </form>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </>
  );
}

import Link from "next/link";

import { Card, DbError, EmptyState, PageHeader, StatCard, adminStyles as styles } from "@/components/admin/ui";
import { ArrowIcon, FeatureIcon } from "@/components/icons/feature-icon";
import { buttonStyles } from "@/components/ui";
import { seoPages } from "@/config/pages";
import { requireAdmin } from "@/lib/auth";
import { countLeads, listLeads } from "@/lib/data/leads";
import { getPostStats, listAllPosts } from "@/lib/data/posts";
import { listPageSeoOverrides } from "@/lib/data/seo";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Dashboard" };

async function loadDashboard() {
  try {
    const [stats, posts, newLeads, leads, overrides] = await Promise.all([
      getPostStats(),
      listAllPosts(),
      countLeads("new"),
      listLeads(),
      listPageSeoOverrides(),
    ]);
    return { stats, posts: posts.slice(0, 5), newLeads, leads: leads.slice(0, 5), overrides };
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  await requireAdmin();
  const data = await loadDashboard();

  return (
    <>
      <PageHeader
        actions={
          <Link className={buttonStyles()} href="/admin/blogs/new">
            <FeatureIcon name="pen" />
            New Blog Post
          </Link>
        }
        description="Overview of your website content, SEO and enquiries."
        eyebrow="Welcome back"
        title="Dashboard"
      />

      {!data ? (
        <DbError />
      ) : (
        <>
          <div className={styles.stats}>
            <StatCard icon="file" label="Published posts" value={data.stats.published} />
            <StatCard icon="pen" label="Draft posts" value={data.stats.drafts} />
            <StatCard icon="users" label="New leads" value={data.newLeads} />
            <StatCard
              icon="search"
              label="Pages with custom SEO"
              value={`${data.overrides.size}/${seoPages.length}`}
            />
          </div>

          <div className={styles.twoCol}>
            <Card
              actions={
                <Link className={buttonStyles({ size: "sm", variant: "outline" })} href="/admin/blogs">
                  All posts
                </Link>
              }
              bodyless
              title="Recent Posts"
            >
              {data.posts.length === 0 ? (
                <EmptyState
                  action={
                    <Link className={buttonStyles({ size: "sm" })} href="/admin/blogs/new">
                      Write your first post
                    </Link>
                  }
                  description="Blog posts help you rank on Google and show your expertise."
                  title="No posts yet"
                />
              ) : (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <tbody>
                      {data.posts.map((post) => (
                        <tr key={post.id}>
                          <td>
                            <span className={styles.cellTitle}>
                              <Link href={`/admin/blogs/edit?id=${post.id}`}>{post.title}</Link>
                            </span>
                            <span className={styles.cellSub}>Updated {formatDate(post.updatedAt)}</span>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <span className={`badge ${post.status === "published" ? "badge-success" : "badge-neutral"}`}>
                              {post.status === "published" ? "Published" : "Draft"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>

            <Card
              actions={
                <Link className={buttonStyles({ size: "sm", variant: "outline" })} href="/admin/leads">
                  All leads
                </Link>
              }
              bodyless
              title="Latest Enquiries"
            >
              {data.leads.length === 0 ? (
                <EmptyState
                  description="Messages from the contact form will appear here."
                  icon="users"
                  title="No enquiries yet"
                />
              ) : (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <tbody>
                      {data.leads.map((lead) => (
                        <tr key={lead.id}>
                          <td>
                            <span className={styles.cellTitle}>{lead.name}</span>
                            <span className={styles.cellSub}>{lead.service || lead.email}</span>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <span className={`badge ${lead.status === "new" ? "badge-brand" : "badge-neutral"}`}>
                              {lead.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>

          <div style={{ marginTop: "var(--space-5)" }}>
            <Card title="SEO Checklist">
              <ul className={styles.checks}>
                <li>
                  <span className={`${styles.dot} ${data.overrides.size > 0 ? styles.dotGood : styles.dotWarn}`} />
                  <span>
                    {data.overrides.size} of {seoPages.length} pages have custom titles & descriptions.{" "}
                    <Link href="/admin/seo" style={{ color: "var(--brand-600)", fontWeight: 600 }}>
                      Review pages
                    </Link>
                  </span>
                </li>
                <li>
                  <span className={`${styles.dot} ${data.stats.published >= 4 ? styles.dotGood : styles.dotWarn}`} />
                  <span>
                    {data.stats.published} published articles — regular posting helps search rankings.
                  </span>
                </li>
                <li>
                  <span className={`${styles.dot} ${styles.dotGood}`} />
                  <span>
                    Sitemap is generated automatically at{" "}
                    <a href="/sitemap.xml" rel="noreferrer" style={{ color: "var(--brand-600)", fontWeight: 600 }} target="_blank">
                      /sitemap.xml
                    </a>{" "}
                    — submit it in Google Search Console.
                  </span>
                </li>
              </ul>
              <div>
                <Link className={buttonStyles({ variant: "outline" })} href="/admin/settings">
                  Site SEO Settings
                  <ArrowIcon />
                </Link>
              </div>
            </Card>
          </div>
        </>
      )}
    </>
  );
}

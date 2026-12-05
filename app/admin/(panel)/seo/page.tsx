import Link from "next/link";

import { Card, DbError, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { seoPages, type SeoPageEntry } from "@/config/pages";
import { requireAdmin } from "@/lib/auth";
import { listPageSeoOverrides, type PageSeoOverride } from "@/lib/data/seo";
import { formatDate } from "@/lib/format";

export const metadata = { title: "Pages SEO" };

const groups: SeoPageEntry["group"][] = ["Main pages", "Services", "Industries"];

function lengthBadge(length: number, min: number, max: number) {
  if (length >= min && length <= max) return "badge-success";
  return "badge-brand";
}

export default async function SeoPagesList() {
  await requireAdmin();

  let overrides: Map<string, PageSeoOverride> | null = null;
  try {
    overrides = await listPageSeoOverrides();
  } catch {
    overrides = null;
  }

  return (
    <>
      <PageHeader
        description="Set the title, meta description, keywords and social image Google and social networks show for each page. Blog posts have their own SEO inside the post editor."
        eyebrow="SEO"
        title="Pages SEO"
      />

      {!overrides ? (
        <DbError />
      ) : (
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          {groups.map((group) => (
            <Card bodyless key={group} title={group}>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Page</th>
                      <th>SEO title</th>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th aria-label="Actions" />
                    </tr>
                  </thead>
                  <tbody>
                    {seoPages
                      .filter((page) => page.group === group)
                      .map((page) => {
                        const override = overrides.get(page.path);
                        const title = override?.title || page.title;
                        const description = override?.description || page.description;
                        return (
                          <tr key={page.path}>
                            <td>
                              <span className={styles.cellTitle}>{page.label}</span>
                              <span className={styles.cellSub}>{page.path}</span>
                            </td>
                            <td style={{ maxWidth: "22rem" }}>{title}</td>
                            <td>
                              <span className={`badge ${lengthBadge(title.length, 30, 60)}`}>{title.length}</span>
                            </td>
                            <td>
                              <span className={`badge ${lengthBadge(description.length, 120, 160)}`}>
                                {description.length}
                              </span>
                            </td>
                            <td>
                              {override ? (
                                <span className="badge badge-success" title={override.updatedAt ? `Updated ${formatDate(override.updatedAt)}` : undefined}>
                                  Custom{override.noIndex ? " · noindex" : ""}
                                </span>
                              ) : (
                                <span className="badge badge-neutral">Default</span>
                              )}
                            </td>
                            <td>
                              <div className={styles.rowActions}>
                                <a
                                  aria-label={`View ${page.label}`}
                                  className={styles.iconButton}
                                  href={page.path}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  <FeatureIcon name="eye" />
                                </a>
                                <Link
                                  aria-label={`Edit SEO for ${page.label}`}
                                  className={styles.iconButton}
                                  href={`/admin/seo/edit?path=${encodeURIComponent(page.path)}`}
                                >
                                  <FeatureIcon name="pen" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

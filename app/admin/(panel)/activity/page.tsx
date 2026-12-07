import { Card, DbError, EmptyState, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { listActivity, type ActivityAction, type ActivityEntry } from "@/lib/data/activity";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Activity" };

const labels: Record<ActivityAction, string> = {
  "login.success": "Signed in",
  "login.failed": "Failed sign-in",
  "login.locked": "Sign-in blocked (too many attempts)",
  logout: "Signed out",
  "post.created": "Post created",
  "post.updated": "Post updated",
  "post.published": "Post published",
  "post.unpublished": "Post unpublished",
  "post.deleted": "Post deleted",
  "seo.updated": "Page SEO updated",
  "seo.reset": "Page SEO reset",
  "settings.updated": "Site settings updated",
  "media.uploaded": "Image uploaded",
  "media.deleted": "Image deleted",
  "lead.status": "Lead status changed",
  "lead.deleted": "Lead deleted",
};

function badge(action: ActivityAction) {
  if (action === "login.failed" || action === "login.locked") return "badge-brand";
  if (action.endsWith(".deleted")) return "badge-neutral";
  return "badge-success";
}

export default async function ActivityPage() {
  await requireAdmin();

  let entries: ActivityEntry[] | null = null;
  try {
    entries = await listActivity();
  } catch {
    entries = null;
  }

  return (
    <>
      <PageHeader
        description="Sign-ins and changes made in this dashboard. The latest 200 entries are shown; entries are removed after 180 days."
        eyebrow="Security"
        title="Activity Log"
      />

      {!entries ? (
        <DbError />
      ) : (
        <Card>
          {entries.length === 0 ? (
            <EmptyState description="Sign-ins and content changes will be listed here." icon="shield" title="No activity yet" />
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>When</th>
                    <th>Action</th>
                    <th>Item</th>
                    <th>By</th>
                    <th>Device ID</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id}>
                      <td>{formatDateTime(entry.createdAt)}</td>
                      <td>
                        <span className={`badge ${badge(entry.action)}`}>{labels[entry.action] ?? entry.action}</span>
                      </td>
                      <td>
                        {entry.target || "—"}
                        {entry.detail ? <span className={styles.cellSub}>{entry.detail}</span> : null}
                      </td>
                      <td>{entry.actor || "—"}</td>
                      <td>
                        <code>{entry.client}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}
    </>
  );
}

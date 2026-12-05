import Link from "next/link";

import { changeLeadStatus, removeLead } from "@/app/admin/actions/leads";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { Card, DbError, EmptyState, PageHeader, adminStyles as styles } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { requireAdmin } from "@/lib/auth";
import { leadStatuses, listLeads, type Lead, type LeadStatus } from "@/lib/data/leads";
import { formatDateTime } from "@/lib/format";

export const metadata = { title: "Leads" };

const statusLabels: Record<LeadStatus, string> = { new: "New", contacted: "Contacted", closed: "Closed" };

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  await requireAdmin();
  const params = await searchParams;
  const status = leadStatuses.find((value) => value === params.status);

  let leads: Lead[] | null = null;
  try {
    leads = await listLeads(status);
  } catch {
    leads = null;
  }

  return (
    <>
      <PageHeader
        description="Every message sent from the website contact form. Update the status as you follow up."
        eyebrow="Sales"
        title="Leads & Enquiries"
      />

      <div className={styles.filters}>
        <Link className={`${styles.filterLink} ${!status ? styles.filterLinkActive : ""}`} href="/admin/leads">
          All
        </Link>
        {leadStatuses.map((value) => (
          <Link
            className={`${styles.filterLink} ${status === value ? styles.filterLinkActive : ""}`}
            href={`/admin/leads?status=${value}`}
            key={value}
          >
            {statusLabels[value]}
          </Link>
        ))}
      </div>

      {!leads ? (
        <DbError />
      ) : leads.length === 0 ? (
        <Card>
          <EmptyState description="New contact form submissions will show up here." icon="users" title="No leads yet" />
        </Card>
      ) : (
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          {leads.map((lead) => (
            <Card
              actions={
                <span className={`badge ${lead.status === "new" ? "badge-brand" : lead.status === "contacted" ? "badge-success" : "badge-neutral"}`}>
                  {statusLabels[lead.status]}
                </span>
              }
              key={lead.id}
              title={`${lead.name}${lead.company ? ` · ${lead.company}` : ""}`}
            >
              <div className={styles.formGrid}>
                <div>
                  <p className="field-hint">Email</p>
                  <a href={`mailto:${lead.email}`} style={{ color: "var(--brand-600)", fontWeight: 600 }}>
                    {lead.email}
                  </a>
                </div>
                <div>
                  <p className="field-hint">Phone</p>
                  {lead.phone ? <a href={`tel:${lead.phone}`}>{lead.phone}</a> : "—"}
                </div>
                <div>
                  <p className="field-hint">Service</p>
                  {lead.service || "—"}
                </div>
                <div>
                  <p className="field-hint">Budget</p>
                  {lead.budget || "—"}
                </div>
              </div>
              <p style={{ whiteSpace: "pre-wrap", fontSize: "var(--fs-md)" }}>{lead.message}</p>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-2)" }}>
                <span className="field-hint" style={{ marginRight: "auto" }}>
                  Received {formatDateTime(lead.createdAt)}
                </span>
                {leadStatuses
                  .filter((value) => value !== lead.status)
                  .map((value) => (
                    <form action={changeLeadStatus} key={value}>
                      <input name="id" type="hidden" value={lead.id} />
                      <input name="status" type="hidden" value={value} />
                      <button className="button-base button-outline button-sm" type="submit">
                        Mark {statusLabels[value].toLowerCase()}
                      </button>
                    </form>
                  ))}
                <form action={removeLead}>
                  <input name="id" type="hidden" value={lead.id} />
                  <ConfirmButton
                    aria-label={`Delete lead from ${lead.name}`}
                    className={`${styles.iconButton} ${styles.dangerButton}`}
                    message="Delete this lead permanently?"
                  >
                    <FeatureIcon name="trash" />
                  </ConfirmButton>
                </form>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}

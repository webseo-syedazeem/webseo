"use server";

import { refresh } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { deleteLead, leadStatuses, setLeadStatus, type LeadStatus } from "@/lib/data/leads";

export async function changeLeadStatus(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as LeadStatus;
  if (!leadStatuses.includes(status)) return;
  await setLeadStatus(id, status);
  await logActivity("lead.status", { actor: session.email, target: id.slice(0, 24), detail: status });
  refresh();
}

export async function removeLead(formData: FormData) {
  const session = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await deleteLead(id);
  // The lead's own details are not copied into the log.
  await logActivity("lead.deleted", { actor: session.email, target: id.slice(0, 24) });
  refresh();
}

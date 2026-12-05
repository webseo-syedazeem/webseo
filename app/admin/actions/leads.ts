"use server";

import { refresh } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { deleteLead, leadStatuses, setLeadStatus, type LeadStatus } from "@/lib/data/leads";

export async function changeLeadStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as LeadStatus;
  if (!leadStatuses.includes(status)) return;
  await setLeadStatus(id, status);
  refresh();
}

export async function removeLead(formData: FormData) {
  await requireAdmin();
  await deleteLead(String(formData.get("id") ?? ""));
  refresh();
}

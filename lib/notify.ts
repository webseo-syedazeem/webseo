import type { LeadInput } from "@/lib/data/leads";

/**
 * Optional email to the team when a new enquiry is saved, sent through the
 * Resend HTTP API (https://resend.com). It is off until all three variables
 * are set on the server:
 *
 *   RESEND_API_KEY     API key (server-side only, never sent to the browser)
 *   LEAD_NOTIFY_TO     where to send notifications, e.g. sales@yourdomain.com
 *   LEAD_NOTIFY_FROM   a sender on a domain verified in Resend,
 *                      e.g. "WebSEO Website <website@yourdomain.com>"
 *
 * The lead is already stored when this runs. A failure here is logged and
 * never reaches the visitor.
 */
export function leadNotificationsEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_TO && process.env.LEAD_NOTIFY_FROM);
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export async function notifyNewLead(lead: LeadInput) {
  if (!leadNotificationsEnabled()) return;

  const lines = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company],
    ["Service", lead.service],
    ["Budget", lead.budget],
    ["Page", lead.source],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${oneLine(value)}`);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_NOTIFY_FROM,
        to: [process.env.LEAD_NOTIFY_TO],
        reply_to: lead.email,
        subject: `New website enquiry from ${oneLine(lead.name).slice(0, 80)}`,
        // Plain text only: nothing a visitor typed is interpreted as HTML.
        text: `${lines.join("\n")}\n\nMessage:\n${lead.message}\n\nManage it in the dashboard: Leads & Enquiries.`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) console.warn("[notify] lead email was not accepted:", response.status);
  } catch (error) {
    console.warn("[notify] lead email failed:", (error as Error).name);
  }
}

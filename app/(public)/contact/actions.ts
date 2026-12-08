"use server";

import { createHash } from "node:crypto";

import { after } from "next/server";

import { createLead } from "@/lib/data/leads";
import { notifyNewLead } from "@/lib/notify";
import { hitRateLimit } from "@/lib/rate-limit";
import { getClientKey } from "@/lib/request";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const linkPattern = /(https?:\/\/|www\.)\S+/i;
const allLinksPattern = /(https?:\/\/|www\.)\S+/gi;
const markupLinkPattern = /\[url[=\]]|\[link[=\]]|<a\s[^>]*href/i;

/* Limits per visitor IP address, stored in MongoDB. */
const HOUR_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 5;
const MAX_PER_DAY = 20;
/** A real person needs longer than this to fill in the form. */
const MIN_FILL_MS = 3000;

const received: ContactFormState = {
  status: "success",
  message: "Thank you! Your message has been received — our team will get back to you shortly.",
};

function field(formData: FormData, name: string, max = 200) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function submitContactForm(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real visitors never fill this hidden field. Bots are told the
  // message was sent so they have no reason to retry.
  if (field(formData, "website")) return received;

  // Time trap: the form reports how long it was open. Scripts that post
  // instantly are dropped. (Absent when JavaScript is off; that is allowed.)
  const elapsed = field(formData, "elapsed", 12);
  if (elapsed && Number(elapsed) < MIN_FILL_MS) return received;

  const lead = {
    name: field(formData, "name", 120),
    email: field(formData, "email", 160).toLowerCase(),
    phone: field(formData, "phone", 40),
    company: field(formData, "company", 160),
    service: field(formData, "service", 160),
    budget: field(formData, "budget", 60),
    message: field(formData, "message", 5000),
    source: field(formData, "source", 200),
  };

  const errors: ContactFormState["errors"] = {};
  if (lead.name.length < 2) errors.name = "Please enter your name.";
  else if (linkPattern.test(lead.name)) errors.name = "Please enter your name without a link.";
  if (!emailPattern.test(lead.email)) errors.email = "Please enter a valid email address.";
  if (lead.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (markupLinkPattern.test(lead.message) || (lead.message.match(allLinksPattern)?.length ?? 0) > 3) {
    errors.message = "Please remove the links from your message and try again.";
  }

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  try {
    const client = await getClientKey();
    const [hour, day] = await Promise.all([
      hitRateLimit(`contact:hour:${client}`, HOUR_MS),
      hitRateLimit(`contact:day:${client}`, 24 * HOUR_MS),
    ]);

    if (hour.count > MAX_PER_HOUR || day.count > MAX_PER_DAY) {
      return {
        status: "error",
        message: "You've sent several messages in a short time. Please wait a while before trying again, or contact us by email or phone.",
      };
    }

    // The same message from the same address within a day is saved once.
    const fingerprint = createHash("sha256").update(`${lead.email}\n${lead.message}`).digest("base64url").slice(0, 32);
    const duplicate = await hitRateLimit(`contact:dup:${fingerprint}`, 24 * HOUR_MS);
    if (duplicate.count > 1) return received;

    await createLead(lead);
    // Sent after the reply, once per saved lead (duplicates stop above).
    after(() => notifyNewLead(lead));
  } catch {
    return {
      status: "error",
      message: "Sorry, we couldn't send your message right now. Please try again in a moment.",
    };
  }

  return received;
}

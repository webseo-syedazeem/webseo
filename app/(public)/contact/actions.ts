"use server";

import { createLead } from "@/lib/data/leads";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function field(formData: FormData, name: string, max = 200) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function submitContactForm(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real visitors never fill this hidden field.
  if (field(formData, "website")) {
    return { status: "success", message: "Thanks! We'll be in touch shortly." };
  }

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
  if (!emailPattern.test(lead.email)) errors.email = "Please enter a valid email address.";
  if (lead.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  try {
    await createLead(lead);
  } catch {
    return {
      status: "error",
      message: "Sorry, we couldn't send your message right now. Please try again in a moment.",
    };
  }

  return {
    status: "success",
    message: "Thank you! Your message has been received — our team will get back to you within one business day.",
  };
}

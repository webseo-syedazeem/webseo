"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";

import { submitContactForm, type ContactFormState } from "@/app/(public)/contact/actions";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";

import styles from "./contact-form.module.css";

const initialState: ContactFormState = { status: "idle", message: "" };

const budgets = ["Not sure yet", "Under $2,000", "$2,000 – $5,000", "$5,000 – $15,000", "$15,000+"];

type ContactFormProps = {
  serviceOptions: readonly string[];
  defaultService?: string;
};

export function ContactForm({ defaultService = "", serviceOptions }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);
  // Spam check: tells the server how long the form was open before sending.
  const openedAt = useRef(0);
  const elapsedInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);
  // Lets analytics (when enabled) count the enquiry; no form content is sent.
  useEffect(() => {
    if (state.status === "success") {
      window.dispatchEvent(new CustomEvent("webseo:lead", { detail: { quote: Boolean(defaultService) } }));
    }
  }, [state.status, defaultService]);
  const options = defaultService && !serviceOptions.includes(defaultService)
    ? [defaultService, ...serviceOptions]
    : serviceOptions;

  if (state.status === "success") {
    return (
      <div className={styles.success} role="status">
        <h3>Message sent!</h3>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className={styles.form}
      noValidate
      onSubmit={() => {
        if (elapsedInput.current) {
          elapsedInput.current.value = String(Math.round(performance.now() - openedAt.current));
        }
      }}
    >
      {state.status === "error" ? (
        <p className="notice notice-error" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className={styles.row}>
        <label className="field">
          <span className="field-label">Full name *</span>
          <input
            aria-invalid={Boolean(state.errors?.name)}
            autoComplete="name"
            className="input"
            name="name"
            placeholder="Your name"
            required
          />
          {state.errors?.name ? <span className="field-error">{state.errors.name}</span> : null}
        </label>
        <label className="field">
          <span className="field-label">Email address *</span>
          <input
            aria-invalid={Boolean(state.errors?.email)}
            autoComplete="email"
            className="input"
            name="email"
            placeholder="you@company.com"
            required
            type="email"
          />
          {state.errors?.email ? <span className="field-error">{state.errors.email}</span> : null}
        </label>
      </div>

      <div className={styles.row}>
        <label className="field">
          <span className="field-label">Phone</span>
          <input autoComplete="tel" className="input" name="phone" placeholder="+1 555 000 0000" type="tel" />
        </label>
        <label className="field">
          <span className="field-label">Company</span>
          <input autoComplete="organization" className="input" name="company" placeholder="Company name" />
        </label>
      </div>

      <div className={styles.row}>
        <label className="field">
          <span className="field-label">Service needed</span>
          <select className="select input" defaultValue={defaultService} name="service">
            <option value="">Select a service</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Estimated budget</span>
          <select className="select input" defaultValue="" name="budget">
            <option value="">Select a range</option>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span className="field-label">Project details *</span>
        <textarea
          aria-invalid={Boolean(state.errors?.message)}
          className="textarea"
          name="message"
          placeholder="Tell us about your project, goals and timeline…"
          required
          rows={5}
        />
        {state.errors?.message ? <span className="field-error">{state.errors.message}</span> : null}
      </label>

      {/* Honeypot field, hidden from people */}
      <label aria-hidden="true" className={styles.honeypot}>
        Website
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      <input name="elapsed" ref={elapsedInput} type="hidden" />

      <div className={styles.footer}>
        <p className="field-hint">We reply as soon as we can. Your details are only used to answer your enquiry.</p>
        <Button disabled={pending} size="lg" type="submit">
          {pending ? "Sending…" : "Send Message"}
          <ArrowIcon />
        </Button>
      </div>
    </form>
  );
}

/** Pre-selects the service from ?service=… links (pricing cards, CTAs). */
export function ContactFormFromQuery({ serviceOptions }: { serviceOptions: readonly string[] }) {
  const searchParams = useSearchParams();
  const service = searchParams.get("service") ?? "";
  const plan = searchParams.get("plan");
  const defaultService = plan ? `${service} — ${plan}` : service;

  return <ContactForm defaultService={defaultService} serviceOptions={serviceOptions} />;
}

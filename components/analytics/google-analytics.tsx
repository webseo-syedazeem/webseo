"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { Button } from "@/components/ui";

import styles from "./analytics.module.css";

const STORAGE_KEY = "webseo-analytics-consent";
const CONSENT_EVENT = "webseo:consent";
/** Sent by the contact form after a message has been saved. */
export const LEAD_EVENT = "webseo:lead";

type Consent = "granted" | "denied" | "unset";
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_EVENT, onChange);
}

/** Adds the Google tag once. Nothing is requested from Google before this runs. */
function loadGtag(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- the Google tag expects the arguments object
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/**
 * Google Analytics 4 for the public website. It is rendered only when a
 * Measurement ID is saved in Site Settings, and the Google script is added
 * only after the visitor accepts. Events carry no names, emails, phone
 * numbers or message text.
 */
export function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  const consent = useSyncExternalStore<Consent | null>(subscribe, readConsent, () => null);

  const choose = useCallback((value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage unavailable: the choice applies to this page view only.
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }, []);

  useEffect(() => {
    if (consent !== "granted") return;
    loadGtag(measurementId);

    const track = (name: string, params: Record<string, string> = {}) => window.gtag?.("event", name, params);
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("phone_click");
      else if (href.startsWith("mailto:")) track("email_click");
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click");
      else if (href.startsWith("/contact#quote")) track("quote_click");
    };
    const onLead = (event: Event) => {
      const quote = (event as CustomEvent<{ quote?: boolean }>).detail?.quote;
      track(quote ? "quote_request" : "generate_lead", { form: "contact" });
    };

    document.addEventListener("click", onClick);
    window.addEventListener(LEAD_EVENT, onLead);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(LEAD_EVENT, onLead);
    };
  }, [consent, measurementId]);

  if (consent !== "unset") return null;

  return (
    <aside aria-label="Analytics consent" className={`${styles.consent} theme-dark`}>
      <p>We use Google Analytics to understand how this site is used. It is loaded only if you accept.</p>
      <div className={styles.actions}>
        <Button onClick={() => choose("denied")} size="sm" variant="outline">
          Decline
        </Button>
        <Button onClick={() => choose("granted")} size="sm">
          Accept
        </Button>
      </div>
    </aside>
  );
}

"use client";

import { useActionState, useState } from "react";

import { updateSettings, type SettingsFormState } from "@/app/admin/actions/settings";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";
import type { SiteSettings, SocialPlatform } from "@/lib/data/settings";

import styles from "./admin.module.css";
import { CharCounter } from "./seo-tools";

const socialLabels: Record<SocialPlatform, string> = {
  linkedin: "LinkedIn",
  facebook: "Facebook",
  instagram: "Instagram",
  youtube: "YouTube",
  x: "X (Twitter)",
};

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, formAction, pending] = useActionState<SettingsFormState, FormData>(updateSettings, {
    status: "idle",
    message: "",
  });
  // Controlled fields keep their values after the form submits.
  const [values, setValues] = useState<Record<string, string>>({
    siteName: settings.siteName,
    defaultTitle: settings.defaultTitle,
    titleTemplate: settings.titleTemplate,
    defaultDescription: settings.defaultDescription,
    defaultKeywords: settings.defaultKeywords.join(", "),
    defaultOgImage: settings.defaultOgImage,
    googleVerification: settings.googleVerification,
    bingVerification: settings.bingVerification,
    gaMeasurementId: settings.gaMeasurementId,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    ...Object.fromEntries(Object.entries(settings.social).map(([key, value]) => [`social_${key}`, value])),
  });

  function bind(name: string) {
    return {
      name,
      value: values[name] ?? "",
      onChange: (event: { target: { value: string } }) =>
        setValues((current) => ({ ...current, [name]: event.target.value })),
    };
  }

  return (
    <form action={formAction} style={{ display: "grid", gap: "var(--space-5)" }}>
      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Default SEO</h2>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.formGrid}>
            <label className="field">
              <span className="field-label">Site name</span>
              <input className="input" {...bind("siteName")} />
            </label>
            <label className="field">
              <span className="field-label">Title template</span>
              <input className="input" placeholder="%s | WebSEO" {...bind("titleTemplate")} />
              <span className="field-hint">%s is replaced by each page&apos;s title.</span>
            </label>
            <label className={`field ${styles.fullWidth}`}>
              <span className={styles.labelRow}>
                <span className="field-label">Default title (home page & fallback)</span>
                <CharCounter max={60} min={30} value={values.defaultTitle} />
              </span>
              <input className="input" {...bind("defaultTitle")} />
            </label>
            <label className={`field ${styles.fullWidth}`}>
              <span className={styles.labelRow}>
                <span className="field-label">Default meta description</span>
                <CharCounter max={160} min={120} value={values.defaultDescription} />
              </span>
              <textarea className="textarea" rows={3} style={{ minHeight: "5rem" }} {...bind("defaultDescription")} />
            </label>
            <label className="field">
              <span className="field-label">Default keywords (comma separated)</span>
              <input className="input" {...bind("defaultKeywords")} />
            </label>
            <label className="field">
              <span className="field-label">Default social share image</span>
              <input className="input" placeholder="/images/… or /media/…" {...bind("defaultOgImage")} />
            </label>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Search Engine Verification</h2>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.formGrid}>
            <label className="field">
              <span className="field-label">Google Search Console code</span>
              <input className="input" placeholder="content value of the google-site-verification tag" {...bind("googleVerification")} />
            </label>
            <label className="field">
              <span className="field-label">Bing Webmaster code</span>
              <input className="input" placeholder="content value of the msvalidate.01 tag" {...bind("bingVerification")} />
            </label>
            <label className="field">
              <span className="field-label">Google Analytics 4 Measurement ID</span>
              <input className="input" placeholder="G-XXXXXXXXXX" {...bind("gaMeasurementId")} />
              <span className="field-hint">Leave empty to keep analytics off. Visitors are asked for consent before it loads.</span>
            </label>
          </div>
          <p className="field-hint">
            Paste only the code from the meta tag&apos;s content attribute. Then submit /sitemap.xml in each tool.
          </p>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Contact Details</h2>
        </div>
        <div className={styles.cardBody}>
          <p className="field-hint">Shown in the header, footer and contact page. Leave a field empty to hide it.</p>
          <div className={styles.formGrid}>
            <label className="field">
              <span className="field-label">Phone</span>
              <input className="input" placeholder="+44 20 0000 0000" {...bind("phone")} />
            </label>
            <label className="field">
              <span className="field-label">Email</span>
              <input className="input" placeholder="hello@yourdomain.com" type="email" {...bind("email")} />
            </label>
            <label className={`field ${styles.fullWidth}`}>
              <span className="field-label">Address / location</span>
              <input className="input" placeholder="City, Country" {...bind("address")} />
            </label>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Social Profiles</h2>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.formGrid}>
            {(Object.keys(socialLabels) as SocialPlatform[]).map((platform) => (
              <label className="field" key={platform}>
                <span className="field-label">{socialLabels[platform]}</span>
                <input className="input" placeholder="https://…" type="url" {...bind(`social_${platform}`)} />
              </label>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.stickyActions}>
        <span role="status">
          {state.status === "success" ? <span className="badge badge-success">{state.message}</span> : null}
          {state.status === "error" ? <span className="field-error">{state.message}</span> : null}
        </span>
        <Button disabled={pending} size="lg" type="submit">
          <FeatureIcon name="check" />
          {pending ? "Saving…" : "Save Settings"}
        </Button>
      </div>
    </form>
  );
}

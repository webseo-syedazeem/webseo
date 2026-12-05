"use client";

import { useActionState, useState } from "react";

import { resetPageSeo, savePageSeo, type SeoFormState } from "@/app/admin/actions/seo";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";
import type { SeoPageEntry } from "@/config/pages";
import type { PageSeoOverride } from "@/lib/data/seo";

import styles from "./admin.module.css";
import { ConfirmButton } from "./confirm-button";
import { CharCounter, SerpPreview } from "./seo-tools";

type SeoFormProps = {
  page: SeoPageEntry;
  override: PageSeoOverride | null;
  siteUrl: string;
};

export function SeoForm({ override, page, siteUrl }: SeoFormProps) {
  const [state, formAction, pending] = useActionState<SeoFormState, FormData>(savePageSeo, {
    status: "idle",
    message: "",
  });
  const [fields, setFields] = useState({
    title: override?.title ?? "",
    description: override?.description ?? "",
    keywords: override?.keywords.join(", ") ?? "",
    ogImage: override?.ogImage ?? "",
    canonical: override?.canonical ?? "",
    noIndex: override?.noIndex ?? false,
  });

  const title = fields.title || page.title;
  const description = fields.description || page.description;

  function bind(name: "title" | "description" | "keywords" | "ogImage" | "canonical") {
    return {
      name,
      value: fields[name],
      onChange: (event: { target: { value: string } }) => setFields((current) => ({ ...current, [name]: event.target.value })),
    };
  }

  return (
    <div className={styles.twoCol}>
      <form action={formAction} className={styles.card}>
        <input name="path" type="hidden" value={page.path} />
        {fields.noIndex ? <input name="noIndex" type="hidden" value="on" /> : null}
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Search & Social</h2>
          <span className={`badge ${override ? "badge-success" : "badge-neutral"}`}>
            {override ? "Custom" : "Using defaults"}
          </span>
        </div>
        <div className={styles.cardBody}>
          {state.status === "error" ? (
            <p className="notice notice-error" role="alert">
              {state.message}
            </p>
          ) : null}

          <label className="field">
            <span className={styles.labelRow}>
              <span className="field-label">SEO title</span>
              <CharCounter max={60} min={30} value={title} />
            </span>
            <input className="input" placeholder={page.title} {...bind("title")} />
            <span className="field-hint">
              Leave empty to use the default. Other pages get “{"| WebSEO"}” added automatically.
            </span>
          </label>

          <label className="field">
            <span className={styles.labelRow}>
              <span className="field-label">Meta description</span>
              <CharCounter max={160} min={120} value={description} />
            </span>
            <textarea className="textarea" placeholder={page.description} rows={4} style={{ minHeight: "6rem" }} {...bind("description")} />
          </label>

          <label className="field">
            <span className="field-label">Keywords (comma separated)</span>
            <input className="input" placeholder={page.keywords.join(", ")} {...bind("keywords")} />
          </label>

          <div className={styles.formGrid}>
            <label className="field">
              <span className="field-label">Social share image URL</span>
              <input className="input" placeholder="/media/… or https://…" {...bind("ogImage")} />
              <span className="field-hint">1200×630 px works best. Upload in the Media Library.</span>
            </label>
            <label className="field">
              <span className="field-label">Canonical URL</span>
              <input className="input" placeholder={`${siteUrl}${page.path}`} {...bind("canonical")} />
              <span className="field-hint">Only set this if the content lives at another URL.</span>
            </label>
          </div>

          <label className={styles.checkboxRow}>
            <input
              checked={fields.noIndex}
              className="checkbox"
              onChange={(event) => setFields((current) => ({ ...current, noIndex: event.target.checked }))}
              type="checkbox"
            />
            Hide this page from search engines (noindex)
          </label>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
            <Button disabled={pending} size="lg" type="submit">
              <FeatureIcon name="check" />
              {pending ? "Saving…" : "Save SEO"}
            </Button>
            {override ? (
              <ConfirmButton
                className="button-base button-subtle button-lg"
                formAction={resetPageSeo}
                message="Reset this page to its default SEO values?"
              >
                <FeatureIcon name="refresh" />
                Reset to default
              </ConfirmButton>
            ) : null}
          </div>
        </div>
      </form>

      <div style={{ display: "grid", gap: "var(--space-5)" }}>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Google Preview</h2>
          </div>
          <div className={styles.cardBody}>
            <SerpPreview description={description} title={page.path === "/" ? title : `${title} | WebSEO`} url={`${siteUrl}${page.path}`} />
          </div>
        </section>
        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Tips</h2>
          </div>
          <div className={styles.cardBody}>
            <ul className={styles.checks}>
              <li>
                <span className={`${styles.dot} ${styles.dotGood}`} />
                Put the most important keyword near the start of the title.
              </li>
              <li>
                <span className={`${styles.dot} ${styles.dotGood}`} />
                Write the description like an ad — say what the visitor gets and include a call to action.
              </li>
              <li>
                <span className={`${styles.dot} ${styles.dotGood}`} />
                Every page should have a unique title and description.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

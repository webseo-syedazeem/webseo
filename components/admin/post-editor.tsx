"use client";

import Link from "next/link";
import { useActionState, useMemo, useRef, useState, type ChangeEvent } from "react";

import { savePost, type PostFormState } from "@/app/admin/actions/posts";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";
import type { Post } from "@/lib/data/posts";
import { renderMarkdown, slugify } from "@/lib/markdown";

import styles from "./admin.module.css";
import { analyzeSeo, CharCounter, SeoScore, SerpPreview } from "./seo-tools";
import { uploadMedia } from "./upload-media";

type PostEditorProps = {
  post?: Post;
  siteUrl: string;
  categories: string[];
};

function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

const toolbar: { label: string; title: string; before: string; after?: string; block?: boolean }[] = [
  { label: "H2", title: "Heading", before: "## ", block: true },
  { label: "H3", title: "Sub-heading", before: "### ", block: true },
  { label: "B", title: "Bold", before: "**", after: "**" },
  { label: "I", title: "Italic", before: "*", after: "*" },
  { label: "Link", title: "Link", before: "[", after: "](https://)" },
  { label: "• List", title: "Bullet list", before: "- ", block: true },
  { label: "1. List", title: "Numbered list", before: "1. ", block: true },
  { label: "Quote", title: "Quote", before: "> ", block: true },
  { label: "Code", title: "Code block", before: "```\n", after: "\n```", block: true },
  { label: "Image", title: "Image", before: "![Describe the image](", after: ")" },
  { label: "—", title: "Divider", before: "\n---\n", block: true },
];

const initialState: PostFormState = { status: "idle", message: "" };

export function PostEditor({ categories, post, siteUrl }: PostEditorProps) {
  const [state, formAction, pending] = useActionState(savePost, initialState);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const [fields, setFields] = useState({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverImage: post?.coverImage ?? "",
    coverAlt: post?.coverAlt ?? "",
    category: post?.category ?? "",
    tags: post?.tags.join(", ") ?? "",
    author: post?.author ?? "",
    status: post?.status ?? "draft",
    publishedAt: toLocalInput(post?.publishedAt ?? null),
    seoTitle: post?.seo.title ?? "",
    seoDescription: post?.seo.description ?? "",
    seoKeywords: post?.seo.keywords.join(", ") ?? "",
    focusKeyword: post?.seo.focusKeyword ?? "",
    canonical: post?.seo.canonical ?? "",
    noIndex: post?.seo.noIndex ?? false,
  });

  type Field = keyof typeof fields;

  function update(name: Field, value: string | boolean) {
    setFields((current) => {
      const next = { ...current, [name]: value };
      if (name === "title" && !slugTouched) next.slug = slugify(String(value));
      return next;
    });
  }

  function bind(name: Field) {
    return {
      name,
      value: String(fields[name]),
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        update(name, event.target.value),
    };
  }

  function applyFormat(item: (typeof toolbar)[number]) {
    const textarea = contentRef.current;
    if (!textarea) return;
    const { selectionStart: start, selectionEnd: end, value } = textarea;
    const selected = value.slice(start, end);
    const needsNewline = item.block && start > 0 && value[start - 1] !== "\n";
    const insert = `${needsNewline ? "\n" : ""}${item.before}${selected}${item.after ?? ""}`;
    const nextValue = value.slice(0, start) + insert + value.slice(end);
    update("content", nextValue);
    requestAnimationFrame(() => {
      textarea.focus();
      const cursor = start + insert.length - (item.after?.length ?? 0);
      textarea.setSelectionRange(cursor, cursor);
    });
  }

  async function handleUpload(event: ChangeEvent<HTMLInputElement>, target: "cover" | "content") {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    setUploadError("");
    const result = await uploadMedia(file);
    setUploading(false);
    if (result.status !== "success" || !result.url) {
      setUploadError(result.message);
      return;
    }
    if (target === "cover") {
      update("coverImage", result.url);
      if (!fields.coverAlt) update("coverAlt", fields.title);
    } else {
      applyFormat({ label: "", title: "", before: `![${file.name.replace(/\.[^.]+$/, "")}](${result.url})` });
    }
  }

  const preview = useMemo(() => (tab === "preview" ? renderMarkdown(fields.content).html : ""), [tab, fields.content]);

  const seoTitle = fields.seoTitle || fields.title;
  const seoDescription = fields.seoDescription || fields.excerpt;
  const analysis = analyzeSeo({
    title: seoTitle,
    description: seoDescription,
    slug: fields.slug,
    content: fields.content,
    focusKeyword: fields.focusKeyword,
    coverAlt: fields.coverImage ? fields.coverAlt : "n/a",
  });

  const publishedIso = fields.publishedAt ? new Date(fields.publishedAt).toISOString() : "";
  const isPublished = fields.status === "published";

  return (
    <form action={formAction}>
      <input name="id" type="hidden" value={post?.id ?? ""} />
      <input name="publishedAt" type="hidden" value={publishedIso} />
      <input name="status" type="hidden" value={fields.status} />
      {fields.noIndex ? <input name="noIndex" type="hidden" value="on" /> : null}

      {state.status === "error" ? (
        <p className="notice notice-error" role="alert" style={{ marginBottom: "var(--space-4)" }}>
          {state.message}
        </p>
      ) : null}

      <div className={styles.editor}>
        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <section className={styles.card}>
            <div className={styles.cardBody}>
              <label className="field">
                <span className="sr-only">Title</span>
                <input
                  aria-invalid={Boolean(state.errors?.title)}
                  className={`input ${styles.titleInput}`}
                  placeholder="Post title"
                  required
                  {...bind("title")}
                />
                {state.errors?.title ? <span className="field-error">{state.errors.title}</span> : null}
              </label>

              <label className="field">
                <span className={styles.labelRow}>
                  <span className="field-label">URL slug</span>
                  <span className="field-hint">
                    {siteUrl}/blog/{fields.slug || "your-post"}
                  </span>
                </span>
                <input
                  aria-invalid={Boolean(state.errors?.slug)}
                  className="input"
                  name="slug"
                  onChange={(event) => {
                    setSlugTouched(true);
                    update("slug", slugify(event.target.value));
                  }}
                  placeholder="your-post-url"
                  value={fields.slug}
                />
                {state.errors?.slug ? <span className="field-error">{state.errors.slug}</span> : null}
              </label>

              <label className="field">
                <span className={styles.labelRow}>
                  <span className="field-label">Excerpt</span>
                  <CharCounter max={160} min={80} value={fields.excerpt} />
                </span>
                <textarea
                  className="textarea"
                  placeholder="A short summary shown on blog cards and used as the meta description if none is set."
                  rows={3}
                  style={{ minHeight: "5rem" }}
                  {...bind("excerpt")}
                />
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <div
              aria-label="Editor view"
              className={styles.tabs}
              onKeyDown={(event) => {
                // Arrow keys move between tabs, as screen-reader users expect.
                if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const next = event.key === "Home" ? "write" : event.key === "End" ? "preview" : tab === "write" ? "preview" : "write";
                setTab(next);
                event.currentTarget.querySelector<HTMLButtonElement>(`[data-tab="${next}"]`)?.focus();
              }}
              role="tablist"
            >
              {(["write", "preview"] as const).map((value) => (
                <button
                  aria-selected={tab === value}
                  className={`${styles.tab} ${tab === value ? styles.tabActive : ""}`}
                  data-tab={value}
                  key={value}
                  onClick={() => setTab(value)}
                  role="tab"
                  tabIndex={tab === value ? 0 : -1}
                  type="button"
                >
                  {value === "write" ? "Write" : "Preview"}
                </button>
              ))}
            </div>
            <div className={styles.cardBody}>
              {tab === "write" ? (
                <div>
                  <div aria-label="Formatting" className={styles.toolbar} role="toolbar">
                    {toolbar.map((item) => (
                      <button
                        className={styles.toolButton}
                        key={item.title}
                        onClick={() => applyFormat(item)}
                        title={item.title}
                        type="button"
                      >
                        {item.label}
                      </button>
                    ))}
                    <label className={styles.toolButton} style={{ display: "inline-flex", alignItems: "center", gap: 4 }} title="Upload image into content">
                      <FeatureIcon name="cloud" width={16} height={16} />
                      {uploading ? "Uploading…" : "Upload"}
                      <input accept="image/*" hidden onChange={(event) => handleUpload(event, "content")} type="file" />
                    </label>
                  </div>
                  <textarea
                    aria-invalid={Boolean(state.errors?.content)}
                    aria-label="Content (Markdown)"
                    className={`textarea ${styles.contentArea}`}
                    placeholder={"Start writing…\n\n## Use headings to structure your article\n\nWrite paragraphs, add **bold** text, [links](https://example.com) and lists."}
                    ref={contentRef}
                    {...bind("content")}
                  />
                  {state.errors?.content ? <span className="field-error">{state.errors.content}</span> : null}
                  <p className="field-hint" style={{ marginTop: "var(--space-2)" }}>
                    Formatting uses Markdown: ## Heading, **bold**, *italic*, [link](url), - list, &gt; quote.
                  </p>
                </div>
              ) : (
                <div className={`${styles.preview} prose`} dangerouslySetInnerHTML={{ __html: preview || "<p>Nothing to preview yet.</p>" }} />
              )}
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Search Engine Optimization</h2>
              <SeoScore score={analysis.score} />
            </div>
            <div className={styles.cardBody}>
              <SerpPreview description={seoDescription} title={seoTitle} url={`${siteUrl}/blog/${fields.slug}`} />

              <div className={styles.formGrid}>
                <label className="field">
                  <span className="field-label">Focus keyword</span>
                  <input className="input" placeholder="e.g. website development cost" {...bind("focusKeyword")} />
                  <span className="field-hint">The main phrase you want this post to rank for.</span>
                </label>
                <label className="field">
                  <span className="field-label">Keywords (comma separated)</span>
                  <input className="input" placeholder="seo, web design, small business" {...bind("seoKeywords")} />
                </label>
                <label className={`field ${styles.fullWidth}`}>
                  <span className={styles.labelRow}>
                    <span className="field-label">SEO title</span>
                    <CharCounter max={60} min={30} value={seoTitle} />
                  </span>
                  <input className="input" placeholder={fields.title || "Defaults to the post title"} {...bind("seoTitle")} />
                </label>
                <label className={`field ${styles.fullWidth}`}>
                  <span className={styles.labelRow}>
                    <span className="field-label">Meta description</span>
                    <CharCounter max={160} min={120} value={seoDescription} />
                  </span>
                  <textarea
                    className="textarea"
                    placeholder={fields.excerpt || "Defaults to the excerpt"}
                    rows={3}
                    style={{ minHeight: "5rem" }}
                    {...bind("seoDescription")}
                  />
                </label>
                <label className="field">
                  <span className="field-label">Canonical URL (optional)</span>
                  <input className="input" placeholder="https://…" type="url" {...bind("canonical")} />
                </label>
                <label className={styles.checkboxRow} style={{ alignSelf: "end", paddingBottom: "var(--space-3)" }}>
                  <input
                    checked={fields.noIndex}
                    className="checkbox"
                    onChange={(event) => update("noIndex", event.target.checked)}
                    type="checkbox"
                  />
                  Hide from search engines (noindex)
                </label>
              </div>

              <ul className={styles.checks}>
                {analysis.checks.map((check) => (
                  <li key={check.label}>
                    <span
                      className={`${styles.dot} ${
                        check.level === "good" ? styles.dotGood : check.level === "warn" ? styles.dotWarn : styles.dotBad
                      }`}
                    />
                    {check.label}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <div className={styles.editorSide}>
          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Publish</h2>
              <span className={`badge ${isPublished ? "badge-success" : "badge-neutral"}`}>
                {isPublished ? "Published" : "Draft"}
              </span>
            </div>
            <div className={styles.cardBody}>
              <label className="field">
                <span className="field-label">Publish date</span>
                <input className="input" onChange={(event) => update("publishedAt", event.target.value)} type="datetime-local" value={fields.publishedAt} />
                <span className="field-hint">Leave empty to use the moment you publish. A future date schedules the post.</span>
                {state.errors?.publishedAt ? <span className="field-error">{state.errors.publishedAt}</span> : null}
              </label>
              <div style={{ display: "grid", gap: "var(--space-2)" }}>
                <Button disabled={pending} name="intent" size="lg" type="submit" value="publish">
                  <FeatureIcon name="rocket" />
                  {pending ? "Saving…" : isPublished ? "Update" : "Publish"}
                </Button>
                <Button disabled={pending} name="intent" type="submit" value="draft" variant="outline">
                  {isPublished ? "Unpublish (save as draft)" : "Save draft"}
                </Button>
                {post && isPublished ? (
                  <Link className="button-base button-subtle" href={`/blog/${post.slug}`} target="_blank">
                    <FeatureIcon name="eye" />
                    View post
                  </Link>
                ) : null}
              </div>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Cover Image</h2>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.coverPreview}>
                {fields.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img alt={fields.coverAlt || "Cover preview"} src={fields.coverImage} />
                ) : (
                  <span className={styles.coverEmpty}>No cover image</span>
                )}
              </div>
              <label className="button-base button-outline" style={{ width: "100%" }}>
                <FeatureIcon name="cloud" />
                {uploading ? "Uploading…" : "Upload image"}
                <input accept="image/*" hidden onChange={(event) => handleUpload(event, "cover")} type="file" />
              </label>
              {uploadError ? <span className="field-error">{uploadError}</span> : null}
              <label className="field">
                <span className="field-label">Image URL</span>
                <input className="input" placeholder="/media/… or https://…" {...bind("coverImage")} />
              </label>
              <label className="field">
                <span className="field-label">Alt text</span>
                <input className="input" placeholder="Describe the image for SEO & accessibility" {...bind("coverAlt")} />
              </label>
            </div>
          </section>

          <section className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Details</h2>
            </div>
            <div className={styles.cardBody}>
              <label className="field">
                <span className="field-label">Category</span>
                <input className="input" list="post-categories" placeholder="e.g. Web Development" {...bind("category")} />
                <datalist id="post-categories">
                  {categories.map((category) => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </label>
              <label className="field">
                <span className="field-label">Tags (comma separated)</span>
                <input className="input" placeholder="nextjs, seo, startups" {...bind("tags")} />
              </label>
              <label className="field">
                <span className="field-label">Author</span>
                <input className="input" placeholder="Author name" {...bind("author")} />
              </label>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}

"use client";

import Image from "next/image";
import { useActionState } from "react";

import { removeMedia, type RemoveMediaState } from "@/app/admin/actions/media";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { buttonStyles } from "@/components/ui";
import type { MediaItem } from "@/lib/data/media";
import { formatBytes, formatDate } from "@/lib/format";

import styles from "./admin.module.css";
import { ConfirmButton } from "./confirm-button";
import { useCopy } from "./copy-field";
import { useMediaUrl } from "./media-url";

const initialState: RemoveMediaState = { status: "idle", message: "" };
const actionClass = (className = "") =>
  buttonStyles({ className: `${styles.mediaAction} ${className}`, size: "sm", variant: "outline" });

export function MediaCard({ item }: { item: MediaItem }) {
  const url = useMediaUrl(item.url);
  const { state: copyState, copy } = useCopy(url);
  const [state, action, pending] = useActionState(removeMedia, initialState);

  return (
    <li aria-busy={pending} className={styles.mediaItem}>
      <a
        aria-label={`Open ${item.name} in a new tab`}
        className={styles.mediaThumbLink}
        href={url}
        rel="noopener noreferrer"
        target="_blank"
      >
        {/* The stored path is used here so the thumbnail is fetched only once. */}
        <Image alt={item.name} className={styles.mediaThumb} height={300} src={item.url} unoptimized width={450} />
      </a>
      <div className={styles.mediaMeta}>
        <span className={styles.mediaName} title={item.name}>
          {item.name}
        </span>
        <span className={styles.mediaInfo}>
          {formatBytes(item.size)} · Uploaded <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
        </span>
        <input
          aria-label={`URL of ${item.name}`}
          className={`input ${styles.mediaUrlInput}`}
          onFocus={(event) => event.target.select()}
          readOnly
          value={url}
        />
        {/* On narrow cards the second word of each label is hidden so the row never wraps. */}
        <div className={styles.mediaActions}>
          <button
            aria-label={`Copy URL of ${item.name}`}
            className={actionClass()}
            onClick={copy}
            title={copyState === "failed" ? "Could not copy. Select the URL and copy it manually." : "Copy URL"}
            type="button"
          >
            <FeatureIcon name={copyState === "copied" ? "check" : "copy"} />
            <span aria-live="polite">
              {copyState === "copied" ? "Copied" : copyState === "failed" ? "Failed" : <>Copy<span className={styles.mediaActionExtra}> URL</span></>}
            </span>
          </button>
          <a
            aria-label={`Open image ${item.name} in a new tab`}
            className={actionClass()}
            href={url}
            rel="noopener noreferrer"
            target="_blank"
            title="Open Image"
          >
            <FeatureIcon name="eye" />
            <span>
              Open<span className={styles.mediaActionExtra}> Image</span>
            </span>
          </a>
          <form action={action}>
            <input name="id" type="hidden" value={item.id} />
            <ConfirmButton
              aria-label={`Delete ${item.name}`}
              className={actionClass(styles.dangerButton)}
              disabled={pending}
              message={`Delete "${item.name}"? Posts and social sharing fields that use it will show a broken image. This cannot be undone.`}
              title="Delete"
            >
              <FeatureIcon name="trash" />
              <span>{pending ? "Deleting…" : "Delete"}</span>
            </ConfirmButton>
          </form>
        </div>
        {state.status === "error" ? (
          <p className="field-error" role="alert">
            {state.message}
          </p>
        ) : null}
      </div>
    </li>
  );
}

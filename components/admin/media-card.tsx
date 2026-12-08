"use client";

import Image from "next/image";
import { useActionState } from "react";

import { removeMedia, type RemoveMediaState } from "@/app/admin/actions/media";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { ButtonLink, buttonStyles } from "@/components/ui";
import type { MediaItem } from "@/lib/data/media";
import { formatBytes, formatDate } from "@/lib/format";

import styles from "./admin.module.css";
import { ConfirmButton } from "./confirm-button";
import { CopyField } from "./copy-field";
import { useMediaUrl } from "./media-url";

const initialState: RemoveMediaState = { status: "idle", message: "" };

export function MediaCard({ item }: { item: MediaItem }) {
  const url = useMediaUrl(item.url);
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
        <Image alt={item.name} className={styles.mediaThumb} height={300} src={item.url} unoptimized width={400} />
      </a>
      <div className={styles.mediaMeta}>
        <span className={styles.mediaName} title={item.name}>
          {item.name}
        </span>
        <span className="field-hint">
          {formatBytes(item.size)} · Uploaded <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
        </span>
        <div className={styles.mediaUrl}>
          <CopyField label={`URL of ${item.name}`} value={item.url} />
          <ButtonLink href={url} rel="noopener noreferrer" size="sm" target="_blank" variant="outline">
            <FeatureIcon name="eye" />
            Open Image
          </ButtonLink>
          <form action={action}>
            <input name="id" type="hidden" value={item.id} />
            <ConfirmButton
              className={buttonStyles({ className: styles.dangerButton, size: "sm", variant: "outline" })}
              disabled={pending}
              message={`Delete "${item.name}"? Posts and social sharing fields that use it will show a broken image. This cannot be undone.`}
            >
              <FeatureIcon name="trash" />
              {pending ? "Deleting…" : "Delete"}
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

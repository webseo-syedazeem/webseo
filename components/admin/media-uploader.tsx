"use client";

import { useActionState } from "react";

import { uploadImage, type UploadState } from "@/app/admin/actions/media";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";

import styles from "./admin.module.css";
import { CopyField } from "./copy-field";

export function MediaUploader() {
  const [state, formAction, pending] = useActionState<UploadState, FormData>(uploadImage, {
    status: "idle",
    message: "",
  });

  return (
    <form action={formAction} style={{ display: "grid", gap: "var(--space-4)" }}>
      <label className={styles.dropzone}>
        <FeatureIcon name="cloud" />
        <strong>Choose an image</strong>
        <span>JPG, PNG, WebP, GIF or AVIF · up to 3 MB</span>
        <input accept="image/jpeg,image/png,image/webp,image/gif,image/avif" name="file" required type="file" />
      </label>
      {state.status === "error" ? (
        <p className="notice notice-error" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.status === "success" && state.url ? (
        <div className="notice notice-success" role="status" style={{ display: "grid", gap: "var(--space-2)" }}>
          {state.message} Image URL:
          <div className={styles.urlRow}>
            <CopyField value={state.url} />
          </div>
        </div>
      ) : null}
      <div>
        <Button disabled={pending} type="submit">
          <FeatureIcon name="cloud" />
          {pending ? "Uploading…" : "Upload"}
        </Button>
      </div>
    </form>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";

import styles from "./admin.module.css";
import { CopyField } from "./copy-field";
import { uploadMedia } from "./upload-media";

type UploadState = { status: "idle" | "success" | "error"; message: string; url?: string };

export function MediaUploader() {
  const router = useRouter();
  const [state, setState] = useState<UploadState>({ status: "idle", message: "" });
  const [pending, setPending] = useState(false);

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = new FormData(form).get("file");

    if (!(file instanceof File)) {
      setState({ status: "error", message: "Choose an image to upload." });
      return;
    }

    setPending(true);
    const result = await uploadMedia(file);
    setPending(false);
    setState(result);
    if (result.status === "success") {
      form.reset();
      router.refresh();
    }
  }

  return (
    <form onSubmit={upload} style={{ display: "grid", gap: "var(--space-4)" }}>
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

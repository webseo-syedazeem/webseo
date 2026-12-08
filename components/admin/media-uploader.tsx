"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button, ButtonLink } from "@/components/ui";
import { formatBytes } from "@/lib/format";
import { allowedImageTypes, detectImageType, maxImageBytes, type ImageType } from "@/lib/media-types";

import styles from "./admin.module.css";
import { CopyField } from "./copy-field";
import { useMediaUrl } from "./media-url";
import { uploadMedia } from "./upload-media";

type UploadState = { status: "idle" | "success" | "error"; message: string; url?: string };
type Selection = { file: File; type: ImageType; preview: string };

const typeLabels: Record<ImageType, string> = {
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WebP",
  "image/gif": "GIF",
  "image/avif": "AVIF",
};

const idle: UploadState = { status: "idle", message: "" };

export function MediaUploader() {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  /** Guards against a second submit before React has re-rendered. */
  const busy = useRef(false);
  /** Counts selections, so a slow check of an older file is ignored. */
  const round = useRef(0);
  const previewUrl = useRef("");
  const [selection, setSelection] = useState<Selection | null>(null);
  const [ready, setReady] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pending, setPending] = useState(false);
  const [state, setState] = useState<UploadState>(idle);
  const uploadedUrl = useMediaUrl(state.url ?? "");

  function clear() {
    round.current += 1;
    if (previewUrl.current) URL.revokeObjectURL(previewUrl.current);
    previewUrl.current = "";
    setSelection(null);
    setReady(false);
    if (input.current) input.current.value = "";
  }

  // Release the preview when leaving the page.
  useEffect(() => () => URL.revokeObjectURL(previewUrl.current), []);

  function fail(message: string) {
    clear();
    setState({ status: "error", message });
  }

  /** Checks a chosen or dropped file with the same rules the server applies. */
  async function select(files: File[]) {
    if (busy.current) return;
    clear();
    setState(idle);

    const file = files[0];
    if (files.length !== 1 || !file) return fail("Choose one image at a time.");
    if (file.size === 0) return fail("This file is empty. Choose another image.");
    if (file.size > maxImageBytes) {
      return fail(`This image is ${formatBytes(file.size)}. Images must be 3 MB or smaller — compress it and try again.`);
    }

    const current = round.current;
    let type: ImageType | null;
    try {
      type = detectImageType(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
    } catch {
      if (current === round.current) fail("Could not read this file. Choose it again.");
      return;
    }
    if (current !== round.current) return;
    if (!type) return fail("Only JPG, PNG, WebP, GIF or AVIF images are allowed.");

    previewUrl.current = URL.createObjectURL(file);
    setSelection({ file, type, preview: previewUrl.current });
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !selection || !ready) return;
    busy.current = true;
    setPending(true);
    setState(idle);
    try {
      const result = await uploadMedia(selection.file);
      setState(result);
      if (result.status === "success") {
        clear();
        router.refresh();
      }
    } finally {
      busy.current = false;
      setPending(false);
    }
  }

  return (
    <form aria-busy={pending} className={styles.mediaUpload} onSubmit={upload}>
      <label
        className={`${styles.dropzone} ${dragging ? styles.dropzoneActive : ""} ${pending ? styles.dropzoneDisabled : ""}`}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (!pending) setDragging(true);
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void select(Array.from(event.dataTransfer.files));
        }}
      >
        <FeatureIcon name="cloud" />
        <strong>{dragging ? "Drop the image to select it" : selection ? "Drag and drop or click to replace the image" : "Drag and drop an image here, or click to choose"}</strong>
        <span>JPG, PNG, WebP, GIF or AVIF · up to 3 MB</span>
        <input
          accept={allowedImageTypes.join(",")}
          className="sr-only"
          disabled={pending}
          name="file"
          onChange={(event) => {
            if (event.target.files?.length) void select(Array.from(event.target.files));
          }}
          ref={input}
          type="file"
        />
      </label>

      {selection ? (
        <div className={styles.selectedMedia}>
          <Image
            alt={`Preview of ${selection.file.name}`}
            className={styles.selectedPreview}
            height={180}
            key={selection.preview}
            onError={() => fail("This file could not be opened as an image. Choose a valid image.")}
            onLoad={() => setReady(true)}
            src={selection.preview}
            unoptimized
            width={240}
          />
          <div className={styles.selectedDetails}>
            <strong className={styles.selectedName}>{selection.file.name}</strong>
            <span className="field-hint">
              {typeLabels[selection.type]} image ({selection.type}) · {formatBytes(selection.file.size)}
            </span>
            <span className={`badge ${ready && !pending ? "badge-success" : "badge-neutral"}`} role="status">
              {pending ? "Uploading…" : ready ? "Ready to upload" : "Checking image…"}
            </span>
            <div>
              <Button
                disabled={pending}
                onClick={() => {
                  clear();
                  setState(idle);
                }}
                size="sm"
                variant="outline"
              >
                <FeatureIcon name="trash" />
                Remove selected image
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {state.status === "error" ? (
        <p className="notice notice-error" role="alert">
          {state.message}
        </p>
      ) : null}

      {state.status === "success" && state.url ? (
        <div className={`notice notice-success ${styles.uploadResult}`} role="status">
          <strong>{state.message} It is now in the library below.</strong>
          <div className={styles.mediaUrl}>
            <CopyField label="URL of the uploaded image" value={state.url} />
            <ButtonLink href={uploadedUrl} rel="noopener noreferrer" size="sm" target="_blank" variant="outline">
              <FeatureIcon name="eye" />
              Open Image
            </ButtonLink>
          </div>
        </div>
      ) : null}

      <div>
        <Button aria-disabled={!selection || !ready || pending} disabled={!selection || !ready || pending} type="submit">
          <FeatureIcon name="cloud" />
          {pending ? "Uploading…" : "Upload image"}
        </Button>
      </div>
    </form>
  );
}

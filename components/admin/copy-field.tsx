"use client";

import { useState } from "react";

import { FeatureIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";

import { useMediaUrl } from "./media-url";

/** Read-only field with the complete image URL and a Copy URL button. */
export function CopyField({ value, label = "Image URL" }: { value: string; label?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const url = useMediaUrl(value);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setState("copied");
      setTimeout(() => setState("idle"), 2000);
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <input aria-label={label} className="input" onFocus={(event) => event.target.select()} readOnly value={url} />
      <Button onClick={copy} size="sm" variant="outline">
        <FeatureIcon name={state === "copied" ? "check" : "copy"} />
        <span aria-live="polite">{state === "copied" ? "Copied" : "Copy URL"}</span>
      </Button>
      {state === "failed" ? (
        <span className="field-error" role="alert">
          Could not copy. Select the URL and copy it manually.
        </span>
      ) : null}
    </>
  );
}

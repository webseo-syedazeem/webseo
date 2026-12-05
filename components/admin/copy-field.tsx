"use client";

import { useState } from "react";

import { FeatureIcon } from "@/components/icons/feature-icon";

import styles from "./admin.module.css";

export function CopyField({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <>
      <input aria-label="Image URL" className="input" onFocus={(event) => event.target.select()} readOnly value={value} />
      <button
        aria-label={copied ? "Copied" : "Copy URL"}
        className={styles.iconButton}
        onClick={async () => {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
        title={copied ? "Copied!" : "Copy URL"}
        type="button"
      >
        <FeatureIcon name={copied ? "check" : "copy"} />
      </button>
    </>
  );
}

"use client";

import { useEffect } from "react";

import { buttonStyles, Container } from "@/components/ui";

type ErrorViewProps = {
  error: unknown;
  retry: () => void;
};

/** Branded fallback shown when a page fails to render. */
export function ErrorView({ error, retry }: ErrorViewProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const reference = error instanceof Error && "digest" in error ? String(error.digest ?? "") : "";

  return (
    <main className="theme-dark flex-1" id="main-content" tabIndex={-1}>
      <Container className="flex flex-col items-start gap-5 py-24" size="lg">
        <p className="eyebrow">Something went wrong</p>
        <h1 style={{ fontSize: "var(--fs-page-title)" }}>
          We couldn&apos;t load this <span style={{ color: "var(--brand-500)" }}>page</span>
        </h1>
        <p className="text-lead">
          This is a problem on our side, not yours. Please try again in a moment.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className={buttonStyles({ size: "lg" })} onClick={() => retry()} type="button">
            Try Again
          </button>
          {/* A full page load, so a broken client state is cleared as well. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className={buttonStyles({ size: "lg", variant: "outline" })} href="/">
            Back to Home
          </a>
        </div>
        {reference ? <p className="field-hint">Reference: {reference}</p> : null}
      </Container>
    </main>
  );
}

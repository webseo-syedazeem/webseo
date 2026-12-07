"use client";

import { ErrorView } from "@/components/sections/error-view";

import "./globals.css";

/** Replaces the whole document when the root layout itself fails. */
export default function GlobalError(props: { error: unknown; retry: () => void }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <title>Something went wrong | WebSEO</title>
        <ErrorView {...props} />
      </body>
    </html>
  );
}

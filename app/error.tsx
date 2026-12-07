"use client";

import { ErrorView } from "@/components/sections/error-view";

export default function Error(props: { error: unknown; retry: () => void }) {
  return <ErrorView {...props} />;
}

"use client";

import { useActionState } from "react";

import { login, type LoginState } from "@/app/admin/actions/auth";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { Button } from "@/components/ui";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(login, { error: "" });

  return (
    <form action={formAction} style={{ display: "grid", gap: "var(--space-4)" }}>
      {state.error ? (
        <p className="notice notice-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <label className="field">
        <span className="field-label">Email</span>
        <input autoComplete="username" className="input" name="email" required type="email" />
      </label>
      <label className="field">
        <span className="field-label">Password</span>
        <input autoComplete="current-password" className="input" name="password" required type="password" />
      </label>
      <Button disabled={pending} size="lg" type="submit">
        {pending ? "Signing in…" : "Sign in"}
        <ArrowIcon />
      </Button>
    </form>
  );
}

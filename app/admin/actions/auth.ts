"use server";

import { redirect } from "next/navigation";

import { createSession, destroySession, verifyCredentials } from "@/lib/auth";

export type LoginState = { error: string };

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  let valid = false;
  try {
    valid = verifyCredentials(email, password);
  } catch {
    return { error: "Admin login is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET." };
  }

  if (!valid) {
    // Slow down repeated guessing.
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { error: "Incorrect email or password." };
  }

  await createSession(email.trim().toLowerCase());
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

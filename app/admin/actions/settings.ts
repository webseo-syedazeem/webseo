"use server";

import { updateTag } from "next/cache";

import { requireAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/data/activity";
import { getSiteOrigins, toStoredMediaUrls } from "@/lib/media-url";
import { saveSettings, SETTINGS_TAG, socialPlatforms, type SiteSettings } from "@/lib/data/settings";

export type SettingsFormState = { status: "idle" | "success" | "error"; message: string };

function text(formData: FormData, name: string, max = 500) {
  return String(formData.get(name) ?? "").trim().slice(0, max);
}

export async function updateSettings(
  _previous: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  const session = await requireAdmin();

  const social = Object.fromEntries(
    socialPlatforms.map((platform) => [platform, text(formData, `social_${platform}`)]),
  ) as SiteSettings["social"];

  const invalidSocial = Object.values(social).find((url) => url && !/^https?:\/\//.test(url));
  if (invalidSocial) {
    return { status: "error", message: `Social links must start with https:// (${invalidSocial})` };
  }

  // Only well-formed ids are accepted, so nothing typed here can inject a script.
  const gaMeasurementId = text(formData, "gaMeasurementId", 20).toUpperCase();
  if (gaMeasurementId && !/^G-[A-Z0-9]{6,14}$/.test(gaMeasurementId)) {
    return { status: "error", message: "The Google Analytics ID must look like G-XXXXXXXXXX." };
  }
  const verification = [text(formData, "googleVerification", 200), text(formData, "bingVerification", 200)];
  if (verification.some((code) => code && !/^[A-Za-z0-9_-]+$/.test(code))) {
    return { status: "error", message: "Verification codes may only contain letters, numbers, - and _. Paste only the content value." };
  }

  const settings: SiteSettings = {
    siteName: text(formData, "siteName", 80) || "WebSEO",
    defaultTitle: text(formData, "defaultTitle", 120),
    titleTemplate: text(formData, "titleTemplate", 80) || "%s | WebSEO",
    defaultDescription: text(formData, "defaultDescription", 320),
    defaultKeywords: text(formData, "defaultKeywords")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
    defaultOgImage: toStoredMediaUrls(text(formData, "defaultOgImage"), await getSiteOrigins()),
    googleVerification: text(formData, "googleVerification", 200),
    bingVerification: text(formData, "bingVerification", 200),
    gaMeasurementId,
    phone: text(formData, "phone", 40),
    email: text(formData, "email", 160),
    address: text(formData, "address", 200),
    social,
  };

  try {
    await saveSettings(settings);
  } catch {
    return { status: "error", message: "Could not save settings. Check the database connection." };
  }

  updateTag(SETTINGS_TAG);
  await logActivity("settings.updated", { actor: session.email });
  return { status: "success", message: "Settings saved. The live site now uses the new values." };
}

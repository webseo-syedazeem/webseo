import { cacheLife, cacheTag } from "next/cache";

import { siteConfig } from "@/config/site";
import { getMongoDb } from "@/lib/mongodb";

export const SETTINGS_TAG = "settings";

export const socialPlatforms = ["linkedin", "facebook", "instagram", "youtube", "x"] as const;
export type SocialPlatform = (typeof socialPlatforms)[number];

export type SiteSettings = {
  siteName: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultKeywords: string[];
  defaultOgImage: string;
  googleVerification: string;
  bingVerification: string;
  /** Google Analytics 4 id ("G-XXXXXXXXXX"); analytics stays off while empty. */
  gaMeasurementId: string;
  phone: string;
  email: string;
  address: string;
  social: Record<SocialPlatform, string>;
};

export const defaultSettings: SiteSettings = {
  siteName: siteConfig.name,
  defaultTitle: siteConfig.defaultTitle,
  titleTemplate: siteConfig.titleTemplate,
  defaultDescription: siteConfig.defaultDescription,
  defaultKeywords: [
    "website development",
    "software development company",
    "mobile app development",
    "AI solutions",
  ],
  defaultOgImage: siteConfig.defaultOgImage,
  googleVerification: "",
  bingVerification: "",
  gaMeasurementId: "",
  phone: "+92 304 144 2334",
  email: "sales@webseo.com.pk",
  address: "28 UM, Zainab Plaza, Model Town Link Rd, Phase 3 GECH Society, Lahore",
  social: { linkedin: "", facebook: "", instagram: "", youtube: "", x: "" },
};

type SettingsDocument = Partial<SiteSettings> & { _id: string };

/** Uncached read for the dashboard. */
export async function readSettingsFromDb(): Promise<SiteSettings> {
  const db = await getMongoDb();
  const doc = await db.collection<SettingsDocument>("settings").findOne({ _id: "site" });

  if (!doc) return defaultSettings;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { _id, ...stored } = doc;
  return {
    ...defaultSettings,
    ...stored,
    social: { ...defaultSettings.social, ...(stored.social ?? {}) },
  };
}

/** Cached read for public pages; refreshed when the dashboard saves. */
export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag(SETTINGS_TAG);
  // Saving in the dashboard clears this tag at once, so a long life is safe.
  cacheLife("weeks");

  try {
    return await readSettingsFromDb();
  } catch {
    return defaultSettings;
  }
}

export async function saveSettings(settings: SiteSettings) {
  const db = await getMongoDb();
  await db
    .collection<SettingsDocument>("settings")
    .updateOne({ _id: "site" }, { $set: settings }, { upsert: true });
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

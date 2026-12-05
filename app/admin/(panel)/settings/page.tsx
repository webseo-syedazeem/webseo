import { SettingsForm } from "@/components/admin/settings-form";
import { DbError, PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { readSettingsFromDb, type SiteSettings } from "@/lib/data/settings";

export const metadata = { title: "Site Settings" };

export default async function SettingsPage() {
  await requireAdmin();

  let settings: SiteSettings | null = null;
  try {
    settings = await readSettingsFromDb();
  } catch {
    settings = null;
  }

  return (
    <>
      <PageHeader
        description="Site-wide SEO defaults, search engine verification, and the contact details shown in the header, footer and contact page."
        eyebrow="SEO"
        title="Site Settings"
      />
      {settings ? <SettingsForm settings={settings} /> : <DbError />}
    </>
  );
}

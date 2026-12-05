import Link from "next/link";

import { SeoForm } from "@/components/admin/seo-form";
import { DbError, EmptyState, PageHeader } from "@/components/admin/ui";
import { buttonStyles } from "@/components/ui";
import { getSeoPage } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { requireAdmin } from "@/lib/auth";
import { readPageSeoOverride, type PageSeoOverride } from "@/lib/data/seo";

export const metadata = { title: "Edit Page SEO" };

export default async function EditSeoPage({ searchParams }: PageProps<"/admin/seo/edit">) {
  await requireAdmin();
  const params = await searchParams;
  const path = typeof params.path === "string" ? params.path : "";
  const page = getSeoPage(path);

  let override: PageSeoOverride | null = null;
  let failed = false;
  if (page) {
    try {
      override = await readPageSeoOverride(path);
    } catch {
      failed = true;
    }
  }

  return (
    <>
      <PageHeader
        actions={
          <Link className={buttonStyles({ variant: "outline" })} href="/admin/seo">
            All pages
          </Link>
        }
        description={page ? `${siteConfig.url}${page.path}` : undefined}
        eyebrow="Pages SEO"
        title={page ? `SEO: ${page.label}` : "Page not found"}
      />

      {params.saved ? (
        <p className="notice notice-success" role="status" style={{ marginBottom: "var(--space-4)" }}>
          SEO saved — the live page now uses these values.
        </p>
      ) : null}
      {params.reset ? (
        <p className="notice notice-success" role="status" style={{ marginBottom: "var(--space-4)" }}>
          Reset to the default SEO values.
        </p>
      ) : null}

      {!page ? (
        <EmptyState description="Choose a page from the list." title="Unknown page" />
      ) : failed ? (
        <DbError />
      ) : (
        <SeoForm key={override?.updatedAt ?? "default"} override={override} page={page} siteUrl={siteConfig.url} />
      )}
    </>
  );
}

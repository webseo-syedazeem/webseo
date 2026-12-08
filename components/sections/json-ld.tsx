import { getSeoPage } from "@/config/pages";
import { absoluteUrl, siteConfig } from "@/config/site";

type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders structured data for search engines. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
      type="application/ld+json"
    />
  );
}

export function breadcrumbJsonLd(items: { href: string; label: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function organizationJsonLd(input: {
  description: string;
  email?: string;
  phone?: string;
  sameAs?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: input.description,
    ...(input.email ? { email: input.email } : {}),
    ...(input.phone ? { telephone: input.phone } : {}),
    ...(input.sameAs && input.sameAs.length > 0 ? { sameAs: input.sameAs } : {}),
  };
}

export function websiteJsonLd(input: { name: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: input.name,
    url: siteConfig.url,
    description: input.description,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}

/** Describes one of the main pages, using its title and description from config/pages.ts. */
export function webPageJsonLd(type: "WebPage" | "AboutPage" | "ContactPage" | "Blog" | "CollectionPage", path: string) {
  const page = getSeoPage(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    ...(page ? { name: page.title, description: page.description } : {}),
    url: absoluteUrl(path),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  };
}

export function serviceJsonLd(input: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}

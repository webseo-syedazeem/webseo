import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FinalCtaSection } from "@/components/home/final-cta-section";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { CheckList, FeatureGrid, sectionStyles, ServiceShowcase } from "@/components/sections/blocks";
import { JsonLd, serviceJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { PageSkeleton } from "@/components/sections/page-skeleton";
import { Section, SectionHeader } from "@/components/sections/section";
import { buttonStyles } from "@/components/ui";
import { getIndustryBySlug, industries, industryHref } from "@/config/industries";
import { getServiceBySlug, type ServiceDetail } from "@/config/services";
import { buildMetadata } from "@/lib/data/seo";

const industryVisualIcons = {
  education: "book",
  healthcare: "heart",
  retail: "cart",
  finance: "wallet",
  logistics: "truck",
  manufacturing: "factory",
} as const;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    path: industryHref(industry.slug),
    title: industry.seo.title,
    description: industry.seo.description,
    keywords: industry.seo.keywords,
    image: industry.solution.image,
  });
}

async function IndustryContent({ params }: Pick<PageProps<"/industries/[slug]">, "params">) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const path = industryHref(industry.slug);
  const related = industry.relatedServices
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is ServiceDetail => Boolean(service));

  return (
    <>
      <JsonLd
        data={serviceJsonLd({ name: industry.solution.name, description: industry.seo.description, path })}
      />
      <PageHero
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { href: path, label: industry.title },
        ]}
        description={industry.hero.description}
        eyebrow={`${industry.title} · ${industry.tagline}`}
        image={
          industry.solution.image
            ? { src: industry.solution.image, alt: industry.solution.imageAlt ?? industry.solution.name }
            : undefined
        }
        primaryAction={{ href: `/contact?service=${encodeURIComponent(industry.solution.name)}#quote`, label: "Get a Free Quote" }}
        secondaryAction={{ href: "/contact#consultation", label: "Book a Demo", icon: "chat" }}
        title={industry.hero.title}
        visualIcon={industryVisualIcons[industry.icon]}
        visualLabel={industry.solution.name}
      />

      <Section labelledBy="solution-heading" tone="light">
        <div className={sectionStyles.split}>
          <div className={sectionStyles.splitCopy}>
            <p className={sectionStyles.eyebrow}>Our Solution</p>
            <h2 className={sectionStyles.heading} id="solution-heading">
              {industry.solution.name}
            </h2>
            <p>
              {industry.solution.summary} Every module can be tailored to your processes, branded for your
              organisation and connected to the tools you already use.
            </p>
            <CheckList items={industry.modules.map((module) => module.title)} />
            <div>
              <Link className={buttonStyles()} href={`/contact?service=${encodeURIComponent(industry.solution.name)}#quote`}>
                Request a Demo
                <ArrowIcon />
              </Link>
            </div>
          </div>
          {industry.solution.image ? (
            <div className={sectionStyles.splitMedia}>
              <Image
                alt={industry.solution.imageAlt ?? industry.solution.name}
                fill
                sizes="(max-width: 63.999rem) 100vw, 50vw"
                src={industry.solution.image}
              />
            </div>
          ) : (
            <FeatureGrid columns={2} items={industry.benefits} />
          )}
        </div>
      </Section>

      <Section labelledBy="modules-heading" tone="muted">
        <SectionHeader
          description="Pick the modules you need today and add more as you grow."
          divider
          eyebrow="Key Features"
          id="modules-heading"
          title="Everything in One Platform"
        />
        <FeatureGrid items={industry.modules} />
      </Section>

      {industry.solution.image ? (
        <Section labelledBy="benefits-heading" tone="dark">
          <SectionHeader eyebrow="Benefits" id="benefits-heading" title={`Why ${industry.title} Teams Choose Us`} />
          <FeatureGrid columns={4} items={industry.benefits} />
        </Section>
      ) : null}

      <Section labelledBy="related-heading" tone="light">
        <SectionHeader
          description="The services we combine to deliver this solution."
          divider
          eyebrow="Related Services"
          id="related-heading"
          title="How We Build It"
        />
        <ServiceShowcase services={related} />
      </Section>

      <FinalCtaSection
        description={`See how a custom ${industry.solution.name.toLowerCase()} can streamline your operations. Get a free consultation and demo.`}
        heading={`Ready to Transform Your ${industry.title} Business?`}
        primaryAction={{ href: `/contact?service=${encodeURIComponent(industry.solution.name)}#quote`, label: "Get a Free Quote" }}
      />
    </>
  );
}

export default function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  return (
    <main>
      <Suspense fallback={<PageSkeleton />}>
        <IndustryContent params={params} />
      </Suspense>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FinalCtaSection } from "@/components/home/final-cta-section";
import { ProcessSection } from "@/components/home/process-section";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { OfferGrid, PricingGrid, ProjectShowcase, TechStack } from "@/components/sections/blocks";
import { JsonLd, serviceJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { PageSkeleton } from "@/components/sections/page-skeleton";
import { Section, SectionHeader } from "@/components/sections/section";
import { buttonStyles } from "@/components/ui";
import { serviceHeroImages } from "@/config/images";
import { serviceProcessSteps } from "@/config/process";
import { getProjectsForService } from "@/config/projects";
import { getServiceBySlug, serviceHref, services } from "@/config/services";
import { buildMetadata } from "@/lib/data/seo";

/*
 * Serve only complete, prerendered pages. A slug that was not built ahead of
 * time is rendered once before the response is sent, so an unknown slug gets
 * a real HTTP 404 instead of a 200 placeholder that fills in later.
 */
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Page not found", robots: { index: false } };

  return buildMetadata({
    path: serviceHref(service.slug),
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    image: serviceHeroImages[service.slug]?.src,
  });
}

async function ServiceContent({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const path = serviceHref(service.slug);
  const projects = getProjectsForService(service.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: service.title, description: service.seo.description, path })} />
      <PageHero
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { href: path, label: service.title },
        ]}
        description={service.hero.description}
        eyebrow={service.hero.eyebrow}
        highlights={service.hero.highlights}
        image={serviceHeroImages[service.slug]}
        primaryAction={{ href: `/contact?service=${encodeURIComponent(service.title)}#quote`, label: "Get a Free Quote" }}
        secondaryAction={{ href: "/contact#consultation", label: "Talk to an Expert", icon: "chat" }}
        title={service.hero.title}
      />

      <Section labelledBy="offer-heading" tone="light">
        <SectionHeader
          description={service.offer.description}
          divider
          eyebrow="What We Offer"
          id="offer-heading"
          title={service.offer.heading}
        />
        <OfferGrid items={service.offer.items} />
      </Section>

      <Section id="pricing" labelledBy="pricing-heading" tone="dark">
        <SectionHeader
          description={service.plans.description}
          eyebrow="Pricing Plans"
          id="pricing-heading"
          title={service.plans.heading}
        />
        <PricingGrid plans={service.plans.items} serviceTitle={service.title} />
      </Section>

      <Section labelledBy="tech-heading" tone="light">
        <TechStack technologies={service.technologies} />
      </Section>

      <ProcessSection heading="A Simple & Transparent Process" numbered steps={serviceProcessSteps} />

      <Section labelledBy="projects-heading" tone="light">
        <SectionHeader
          action={
            <Link className={buttonStyles({ variant: "outline" })} href="/portfolio">
              View Full Portfolio
              <ArrowIcon />
            </Link>
          }
          eyebrow="Sample Solutions"
          id="projects-heading"
          title={service.projectsHeading}
        />
        <ProjectShowcase projects={projects} />
      </Section>

      <FinalCtaSection
        description={service.cta.description}
        heading={service.cta.heading}
        primaryAction={{ href: `/contact?service=${encodeURIComponent(service.title)}#quote`, label: "Get a Free Quote" }}
        secondaryAction={{ href: "/contact#consultation", label: "Schedule a Call" }}
      />
    </>
  );
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <main>
      <Suspense fallback={<PageSkeleton />}>
        <ServiceContent params={params} />
      </Suspense>
    </main>
  );
}

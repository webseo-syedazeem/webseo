import { FinalCtaSection } from "@/components/home/final-cta-section";
import { ProcessSection } from "@/components/home/process-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { IndustryCards } from "@/components/sections/blocks";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { pageHeroImages } from "@/config/images";
import { industries } from "@/config/industries";
import { buildMetadata } from "@/lib/data/seo";

export function generateMetadata() {
  return buildMetadata({ path: "/industries" });
}

export default function IndustriesPage() {
  return (
    <main>
      <JsonLd data={webPageJsonLd("CollectionPage", "/industries")} />
      <PageHero
        accent="Serve"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
        ]}
        description="Reliable, scalable technology tailored to the way your industry works — from classrooms and clinics to warehouses and factory floors."
        highlights={[
          { icon: "layers", label: "Industry-Specific" },
          { icon: "shield", label: "Secure & Compliant" },
          { icon: "rocket", label: "Built to Scale" },
        ]}
        image={pageHeroImages.industries}
        title="Industries We"
      />

      <Section labelledBy="industries-list-heading" tone="muted">
        <SectionHeader
          description="Each industry has its own workflows, regulations and customers. We build solutions that fit them from day one."
          divider
          eyebrow="Industries We Serve"
          id="industries-list-heading"
          title="Digital Solutions for Every Industry"
        />
        <IndustryCards industries={industries} />
      </Section>

      <WhyChooseSection />
      <ProcessSection />
      <FinalCtaSection
        description="Tell us about your business and we'll show you how the right software can help."
        heading="Let's Talk About Your Industry"
      />
    </main>
  );
}

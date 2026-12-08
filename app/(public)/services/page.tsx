import { FinalCtaSection } from "@/components/home/final-cta-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServiceShowcase, TechStack } from "@/components/sections/blocks";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { pageHeroImages } from "@/config/images";
import { services } from "@/config/services";
import { buildMetadata } from "@/lib/data/seo";

export function generateMetadata() {
  return buildMetadata({ path: "/services" });
}

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={webPageJsonLd("CollectionPage", "/services")} />
      <PageHero
        accent="Services"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
        ]}
        description="End-to-end digital solutions to build, grow and transform your business."
        highlights={[
          { icon: "shield", label: "Custom Solutions" },
          { icon: "rocket", label: "Scalable & Secure" },
          { icon: "chat", label: "Ongoing Support" },
        ]}
        image={pageHeroImages.services}
        title="Our"
      />

      <Section labelledBy="offer-heading" tone="light">
        <SectionHeader
          description="From concept to deployment, we deliver high-quality, scalable and future-ready digital solutions tailored to your business goals."
          divider
          eyebrow="What We Offer"
          id="offer-heading"
          title="Comprehensive Digital Development Services"
        />
        <ServiceShowcase services={services} />
      </Section>

      <IndustriesSection
        description="We build digital products for a wide range of industries, with the flexibility to meet unique business needs."
        heading={["Solutions Across", "Multiple Industries"]}
      />

      <ProcessSection heading="A Simple, Transparent & Agile Process" numbered />

      <Section labelledBy="tech-heading" tone="light">
        <TechStack
          heading="Built with Leading Technologies"
          technologies={["React", "Flutter", "Laravel", "Node.js", "Python", "AWS", "Azure", "Next.js"]}
        />
      </Section>

      <FinalCtaSection
        description="Let's turn your idea into a powerful digital solution. Get a free consultation and expert guidance from our team."
        heading="Have a Project in Mind?"
      />
    </main>
  );
}

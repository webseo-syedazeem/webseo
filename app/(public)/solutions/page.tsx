import { FinalCtaSection } from "@/components/home/final-cta-section";
import { FeatureGrid, IndustryCards } from "@/components/sections/blocks";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { pageHeroImages } from "@/config/images";
import { industries } from "@/config/industries";
import { buildMetadata } from "@/lib/data/seo";

export function generateMetadata() {
  return buildMetadata({ path: "/solutions" });
}

export default function SolutionsPage() {
  return (
    <main>
      <JsonLd data={webPageJsonLd("WebPage", "/solutions")} />
      <PageHero
        accent="Solutions"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/solutions", label: "Solutions" },
        ]}
        description="Proven business systems we customise for your organisation — launch faster than building from scratch, without the limits of off-the-shelf software."
        highlights={[
          { icon: "zap", label: "Faster Launch" },
          { icon: "settings", label: "Fully Customisable" },
          { icon: "chat", label: "Ongoing Support" },
        ]}
        image={pageHeroImages.solutions}
        title="Ready-to-Customise Business"
      />

      <Section labelledBy="solutions-heading" tone="muted">
        <SectionHeader
          description="Each solution is a starting point — we adapt the modules, branding and integrations to your workflow."
          divider
          eyebrow="Our Solutions"
          id="solutions-heading"
          title="Business Systems for Every Industry"
        />
        <IndustryCards industries={industries} linkLabel="View Solution" showSolution />
      </Section>

      <Section labelledBy="included-heading" tone="dark">
        <SectionHeader eyebrow="Included With Every Solution" id="included-heading" title="Built for the Long Run" />
        <FeatureGrid
          columns={4}
          items={[
            { icon: "palette", title: "Your Branding", description: "Your logo, colours and domain across web and mobile." },
            { icon: "users", title: "Roles & Permissions", description: "Control exactly who can see and change what." },
            { icon: "cloud", title: "Cloud Hosting", description: "Secure deployment with backups and monitoring." },
            { icon: "refresh", title: "Updates & Support", description: "Improvements and fixes as your needs evolve." },
          ]}
        />
      </Section>

      <FinalCtaSection
        description="Book a free demo and we'll walk you through the solution that fits your business."
        heading="See a Solution in Action"
        primaryAction={{ href: "/contact#consultation", label: "Book a Free Demo" }}
      />
    </main>
  );
}

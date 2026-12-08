import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { GlobalTrustSection } from "@/components/home/global-trust-section";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/sections/json-ld";
import { buildMetadata } from "@/lib/data/seo";
import { getSiteSettings, socialPlatforms } from "@/lib/data/settings";

export function generateMetadata() {
  return buildMetadata({ path: "/" });
}

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <main>
      <JsonLd
        data={organizationJsonLd({
          description: settings.defaultDescription,
          email: settings.email,
          phone: settings.phone,
          sameAs: socialPlatforms.map((platform) => settings.social[platform]).filter(Boolean),
        })}
      />
      <JsonLd data={websiteJsonLd({ name: settings.siteName, description: settings.defaultDescription })} />
      <Hero />
      <ServicesSection />
      <IndustriesSection />
      <FeaturedProjectsSection />
      <WhyChooseSection />
      <GlobalTrustSection />
      <ProcessSection />
      <FinalCtaSection />
    </main>
  );
}

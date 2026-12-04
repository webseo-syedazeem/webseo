import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { FinalCtaSection } from "@/components/home/final-cta-section";
import { GlobalTrustSection } from "@/components/home/global-trust-section";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";

export default function Home() {
  return (
    <main>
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

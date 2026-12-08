import Link from "next/link";

import { FinalCtaSection } from "@/components/home/final-cta-section";
import { GlobalTrustSection } from "@/components/home/global-trust-section";
import { ProcessSection } from "@/components/home/process-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { CheckList, FeatureGrid, sectionStyles } from "@/components/sections/blocks";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { ResponsiveImage, buttonStyles } from "@/components/ui";
import { pageHeroImages, sectionImages } from "@/config/images";
import { buildMetadata } from "@/lib/data/seo";

export function generateMetadata() {
  return buildMetadata({ path: "/about" });
}

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={webPageJsonLd("AboutPage", "/about")} />
      <PageHero
        accent="WebSEO"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
        description="A global technology company delivering websites, software, mobile apps and AI solutions to startups, businesses and enterprises."
        highlights={[
          { icon: "globe", label: "Global Clients" },
          { icon: "users", label: "Expert Team" },
          { icon: "shield", label: "Reliable Delivery" },
        ]}
        image={pageHeroImages.about}
        title="About"
      />

      <Section labelledBy="story-heading" tone="light">
        <div className={sectionStyles.split}>
          <div className={sectionStyles.splitMedia}>
            <ResponsiveImage
              alt={sectionImages.aboutTeam.alt}
              sizes="(max-width: 63.999rem) 100vw, 50vw"
              src={sectionImages.aboutTeam.src}
              width={sectionImages.aboutTeam.width}
            />
          </div>
          <div className={sectionStyles.splitCopy}>
            <p className={sectionStyles.eyebrow}>Who We Are</p>
            <h2 className={sectionStyles.heading} id="story-heading">
              Your Technology Partner From Idea to Growth
            </h2>
            <p>
              We are designers, developers and strategists who help businesses turn ideas into
              reliable digital products. From a first website to complex enterprise software, we
              handle the full journey — discovery, design, development, launch and ongoing support.
            </p>
            <p>
              We believe great software is built on clear communication, honest timelines and
              clean, scalable code. That&apos;s why we work as an extension of your team, not just
              a vendor.
            </p>
            <CheckList
              items={[
                "End-to-end delivery under one roof",
                "Transparent process with regular demos",
                "Scalable, secure and maintainable code",
                "Long-term support after launch",
              ]}
            />
            <div>
              <Link className={buttonStyles()} href="/services">
                Explore Our Services
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="values-heading" tone="dark">
        <SectionHeader
          description="The principles that guide every project we take on."
          eyebrow="Our Values"
          id="values-heading"
          title="What Drives Us"
        />
        <FeatureGrid
          columns={4}
          items={[
            { icon: "rocket", title: "Our Mission", description: "Make world-class technology accessible to businesses of every size." },
            { icon: "eye", title: "Our Vision", description: "Be the most trusted digital partner for growing businesses worldwide." },
            { icon: "chat", title: "Transparency", description: "Clear scope, honest timelines and regular updates at every stage." },
            { icon: "sparkles", title: "Quality First", description: "Thoughtful design and clean code that stand the test of time." },
          ]}
        />
      </Section>

      <WhyChooseSection />
      <GlobalTrustSection />
      <ProcessSection />
      <FinalCtaSection />
    </main>
  );
}

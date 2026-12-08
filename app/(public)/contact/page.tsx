import { Suspense } from "react";

import { ContactForm, ContactFormFromQuery } from "@/components/contact/contact-form";
import { ContactIcon } from "@/components/layout/footer-icons";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { JsonLd, webPageJsonLd } from "@/components/sections/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/section";
import { pageHeroImages } from "@/config/images";
import { industries } from "@/config/industries";
import { services } from "@/config/services";
import { buildMetadata } from "@/lib/data/seo";
import { getSiteSettings, phoneHref } from "@/lib/data/settings";

import styles from "./contact.module.css";

const serviceOptions = [
  ...services.map((service) => service.title),
  ...industries.map((industry) => industry.solution.name),
  "Other",
];

const nextSteps = [
  { title: "We review your request", description: "A specialist reads your brief and gets back to you." },
  { title: "Free consultation call", description: "We discuss your goals, scope and options." },
  { title: "Proposal & quote", description: "You receive a clear plan, timeline and fixed quote." },
];

export function generateMetadata() {
  return buildMetadata({ path: "/contact" });
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      <JsonLd data={webPageJsonLd("ContactPage", "/contact")} />
      <PageHero
        accent="Free Quote"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/contact", label: "Contact" },
        ]}
        description="Tell us about your project. We'll get back to you with ideas, a plan and a free, no-obligation quote."
        highlights={[
          { icon: "zap", label: "Prompt Reply" },
          { icon: "chat", label: "Free Consultation" },
          { icon: "lock", label: "Confidential" },
        ]}
        image={pageHeroImages.contact}
        title="Let's Talk — Get a"
      />

      <Section labelledBy="contact-form-heading" tone="muted">
        <div className={styles.layout}>
          <div className={styles.formCard} id="quote">
            <span className={styles.anchor} id="consultation" />
            <p className={styles.eyebrow}>Start Your Project</p>
            <h2 className={styles.heading} id="contact-form-heading">
              Request a Free Quote
            </h2>
            <Suspense fallback={<ContactForm serviceOptions={serviceOptions} />}>
              <ContactFormFromQuery serviceOptions={serviceOptions} />
            </Suspense>
          </div>

          <aside className={`${styles.infoCard} theme-dark`} aria-label="Contact details">
            <h2 className={styles.infoHeading}>Contact Information</h2>
            <ul className={styles.infoList}>
              {settings.phone ? (
                <li>
                  <ContactIcon name="phone" />
                  <a href={phoneHref(settings.phone)}>{settings.phone}</a>
                </li>
              ) : null}
              {settings.email ? (
                <li>
                  <ContactIcon name="email" />
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              ) : null}
              {settings.address ? (
                <li>
                  <ContactIcon name="location" />
                  <span>{settings.address}</span>
                </li>
              ) : null}
              <li>
                <FeatureIcon name="globe" />
                <span>Available to clients worldwide</span>
              </li>
            </ul>

            <h3 className={styles.stepsHeading}>What happens next?</h3>
            <ol className={styles.steps}>
              {nextSteps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNumber}>{index + 1}</span>
                  <span>
                    <strong>{step.title}</strong>
                    {step.description}
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>
    </main>
  );
}

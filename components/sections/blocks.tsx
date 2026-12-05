import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { IndustryIcon } from "@/components/home/industry-icons";
import { ServiceIcon } from "@/components/home/service-icons";
import { ArrowIcon, FeatureIcon, type FeatureIconName } from "@/components/icons/feature-icon";
import { buttonStyles } from "@/components/ui";
import { industryHref, type IndustryDetail } from "@/config/industries";
import type { FeaturedProject } from "@/config/projects";
import { serviceHref, type PricingPlan, type ServiceDetail, type ServiceOffering } from "@/config/services";

import styles from "./sections.module.css";

/* ------------------------------- Offerings ------------------------------- */

export function OfferGrid({ items }: { items: readonly ServiceOffering[] }) {
  return (
    <ul className={styles.offerGrid}>
      {items.map((item) => (
        <li className={styles.offerItem} key={`${item.title}-${item.note ?? ""}`}>
          <FeatureIcon className={styles.offerIcon} name={item.icon} />
          <span className={styles.offerTitle}>
            {item.title}
            {item.note ? <span className={styles.offerNote}>{item.note}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------- Feature cards ----------------------------- */

type FeatureGridItem = { icon: FeatureIconName; title: string; description: string };

export function FeatureGrid({
  columns = 3,
  headingLevel = "h3",
  items,
}: {
  columns?: 2 | 3 | 4;
  headingLevel?: "h3" | "h4";
  items: readonly FeatureGridItem[];
}) {
  const Heading = headingLevel;
  return (
    <ul className={styles.featureGrid} style={{ "--columns": columns } as CSSProperties}>
      {items.map((item) => (
        <li className={styles.featureCard} key={item.title}>
          <span className={styles.featureIconShell}>
            <FeatureIcon name={item.icon} />
          </span>
          <Heading className={styles.featureTitle}>{item.title}</Heading>
          <p className={styles.featureDescription}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

/* -------------------------------- Pricing -------------------------------- */

export function PricingGrid({ plans, serviceTitle }: { plans: readonly PricingPlan[]; serviceTitle: string }) {
  return (
    <ul className={styles.pricingGrid}>
      {plans.map((plan) => (
        <li className={`${styles.plan} ${plan.featured ? styles.planFeatured : ""}`} key={plan.name}>
          {plan.featured ? (
            <span className={styles.planBadge}>
              <FeatureIcon name="sparkles" width={12} height={12} />
              Most Popular
            </span>
          ) : null}
          <div className={styles.planHeader}>
            <FeatureIcon className={styles.planIcon} name={plan.icon} />
            <h3 className={styles.planName}>{plan.name}</h3>
          </div>
          <p className={styles.planDescription}>{plan.description}</p>
          <ul className={styles.planFeatures}>
            {plan.features.map((feature) => (
              <li key={feature}>
                <FeatureIcon className={styles.planCheck} name="check" />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            className={buttonStyles({
              className: styles.planAction,
              size: "lg",
              variant: plan.featured ? "primary" : "outline",
            })}
            href={`/contact?service=${encodeURIComponent(serviceTitle)}&plan=${encodeURIComponent(plan.name)}#quote`}
          >
            Get Started
            <ArrowIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------ Technologies ----------------------------- */

export function TechStack({
  heading = "Technologies We Use",
  id = "tech-heading",
  technologies,
}: {
  heading?: string;
  id?: string;
  technologies: readonly string[];
}) {
  return (
    <div className={styles.techLayout}>
      <h2 className={styles.techHeading} id={id}>
        {heading}
      </h2>
      <ul className={styles.techList} style={{ "--columns": Math.min(technologies.length, 8) } as CSSProperties}>
        {technologies.map((tech) => (
          <li className={styles.techItem} key={tech}>
            <span aria-hidden="true" className={styles.techMark}>
              {tech.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
            </span>
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------- Service showcase --------------------------- */

export function ServiceShowcase({ services }: { services: readonly ServiceDetail[] }) {
  return (
    <ul className={styles.showcaseGrid}>
      {services.map((service) => (
        <li key={service.slug}>
          <Link className={styles.showcaseCard} href={serviceHref(service.slug)}>
            <span className={styles.showcaseIcon}>
              <ServiceIcon name={service.icon} />
            </span>
            <ServiceIcon aria-hidden="true" className={styles.showcaseWatermark} name={service.icon} />
            <h3 className={styles.showcaseTitle}>
              <span>{service.cardTitle[0]}</span>
              <span>{service.cardTitle[1]}</span>
            </h3>
            <p className={styles.showcaseDescription}>{service.summary}</p>
            <span className={styles.learnMore}>
              Learn More
              <ArrowIcon />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------- Project showcase --------------------------- */

export function ProjectShowcase({ projects }: { projects: readonly FeaturedProject[] }) {
  return (
    <ul className={styles.projectGrid}>
      {projects.map((project) => (
        <li key={project.slug}>
          <Link className={styles.projectRow} href={project.href}>
            <span className={styles.projectImage}>
              <Image
                alt={project.imageAlt}
                fill
                sizes="(max-width: 47.999rem) 60vw, 20vw"
                src={project.image}
              />
            </span>
            <span className={styles.projectMeta}>
              <FeatureIcon className={styles.projectMetaIcon} name="monitor" />
              <span className={styles.projectCategory}>{project.category}</span>
              <span className={styles.projectNote}>{project.categoryNote}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------- Industry cards ---------------------------- */

export function IndustryCards({
  industries,
  linkLabel = "Explore Solutions",
  showSolution = false,
}: {
  industries: readonly IndustryDetail[];
  linkLabel?: string;
  showSolution?: boolean;
}) {
  return (
    <ul className={styles.featureGrid} style={{ "--columns": 3 } as CSSProperties}>
      {industries.map((industry) => (
        <li key={industry.slug}>
          <Link className={`${styles.featureCard} ${styles.linkCard}`} href={industryHref(industry.slug)}>
            <span className={styles.featureIconShell}>
              <IndustryIcon name={industry.icon} />
            </span>
            <h3 className={styles.featureTitle}>
              {showSolution ? industry.solution.name : industry.title}
            </h3>
            <p className={styles.featureDescription}>
              {showSolution ? industry.solution.summary : industry.hero.description}
            </p>
            <span className={styles.cardMeta}>
              {showSolution ? industry.title : industry.tagline}
            </span>
            <span className={styles.learnMore}>
              {linkLabel}
              <ArrowIcon />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------ Check list ------------------------------- */

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.checkList}>
      {items.map((item) => (
        <li key={item}>
          <FeatureIcon className={styles.planCheck} name="check" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export { styles as sectionStyles };

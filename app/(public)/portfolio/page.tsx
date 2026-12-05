import Image from "next/image";
import Link from "next/link";

import { FinalCtaSection } from "@/components/home/final-cta-section";
import { ArrowIcon } from "@/components/icons/feature-icon";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeader } from "@/components/sections/section";
import { getIndustryBySlug, industryHref } from "@/config/industries";
import { featuredProjects } from "@/config/projects";
import { getServiceBySlug, serviceHref } from "@/config/services";
import { buildMetadata } from "@/lib/data/seo";

import styles from "./portfolio.module.css";

export function generateMetadata() {
  return buildMetadata({ path: "/portfolio" });
}

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        accent="Work"
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/portfolio", label: "Portfolio" },
        ]}
        description="A glimpse of the websites, software and mobile platforms we design and build for businesses across industries."
        highlights={[
          { icon: "monitor", label: "Web Platforms" },
          { icon: "layers", label: "Business Software" },
          { icon: "smartphone", label: "Mobile Apps" },
        ]}
        image={{
          src: "/images/projects/school-management.webp",
          alt: "Laptop showing a school management dashboard project",
        }}
        title="Our"
      />

      <Section labelledBy="projects-heading" tone="light">
        <SectionHeader
          description="Every project starts with understanding the business behind it. Here's a selection of recent work."
          divider
          eyebrow="Featured Projects"
          id="projects-heading"
          title="Projects We're Proud Of"
        />

        <ul className={styles.list}>
          {featuredProjects.map((project, index) => {
            const industry = getIndustryBySlug(project.industry);
            return (
              <li className={styles.project} id={project.slug} key={project.slug}>
                <div className={`${styles.media} ${index % 2 === 1 ? styles.mediaRight : ""}`}>
                  <Image
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 63.999rem) 100vw, 55vw"
                    src={project.image}
                  />
                </div>
                <div className={styles.copy}>
                  <p className={styles.category}>{project.category}</p>
                  <h3 className={styles.title}>{project.title}</h3>
                  <p className={styles.description}>{project.description}.</p>

                  <dl className={styles.meta}>
                    {industry ? (
                      <div>
                        <dt>Industry</dt>
                        <dd>
                          <Link href={industryHref(industry.slug)}>{industry.title}</Link>
                        </dd>
                      </div>
                    ) : null}
                    <div>
                      <dt>Technologies</dt>
                      <dd>{project.technologies.join(", ")}</dd>
                    </div>
                  </dl>

                  <ul className={styles.services} aria-label="Services delivered">
                    {project.services.map((slug) => {
                      const service = getServiceBySlug(slug);
                      return service ? (
                        <li key={slug}>
                          <Link href={serviceHref(slug)}>{service.title}</Link>
                        </li>
                      ) : null;
                    })}
                  </ul>

                  <Link className={styles.link} href={`/contact?service=${encodeURIComponent(project.title)}#quote`}>
                    Build Something Similar
                    <ArrowIcon />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <FinalCtaSection />
    </main>
  );
}

import type { CSSProperties } from "react";

import { Container } from "@/components/ui";
import { homepageIndustries, type IndustryItem } from "@/config/industries";

import { IndustryCard } from "./industry-card";
import styles from "./industries-section.module.css";

type IndustriesSectionProps = {
  description?: string;
  eyebrow?: string;
  heading?: readonly [string, string];
  industries?: readonly IndustryItem[];
};

export function IndustriesSection({
  description = "Powering businesses across diverse sectors with reliable and scalable technology.",
  eyebrow = "Industries We Serve",
  heading = ["Digital Solutions for", "Every Industry"],
  industries = homepageIndustries,
}: IndustriesSectionProps) {
  return (
    <section
      aria-labelledby="industries-heading"
      className={`${styles.section} theme-light`}
    >
      <Container size="xl">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.heading} id="industries-heading">
              <span>{heading[0]}</span>
              <span>{heading[1]}</span>
            </h2>
            <p className={styles.description}>{description}</p>
          </div>

          <ul
            className={styles.grid}
            style={{ "--item-count": industries.length } as CSSProperties}
          >
            {industries.map((industry) => (
              <IndustryCard industry={industry} key={industry.href} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

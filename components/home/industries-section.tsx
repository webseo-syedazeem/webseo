import { Container } from "@/components/ui";
import { homepageIndustries } from "@/config/industries";

import { IndustryCard } from "./industry-card";
import styles from "./industries-section.module.css";

export function IndustriesSection() {
  return (
    <section
      aria-labelledby="industries-heading"
      className={`${styles.section} theme-light`}
    >
      <Container size="xl">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Industries We Serve</p>
            <h2 className={styles.heading} id="industries-heading">
              <span>Digital Solutions for</span>
              <span>Every Industry</span>
            </h2>
            <p className={styles.description}>
              Powering businesses across diverse sectors with reliable and
              scalable technology.
            </p>
          </div>

          <ul className={styles.grid}>
            {homepageIndustries.map((industry) => (
              <IndustryCard industry={industry} key={industry.href} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

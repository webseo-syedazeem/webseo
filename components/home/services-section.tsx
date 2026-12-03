import { Container } from "@/components/ui";
import { homepageServices } from "@/config/services";

import { ServiceCard } from "./service-card";
import styles from "./services-section.module.css";

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className={`${styles.section} theme-dark`}
    >
      <Container size="xl">
        <div className={styles.headingRow}>
          <div>
            <p className={styles.eyebrow}>Our Services</p>
            <h2 className={styles.heading} id="services-heading">
              <span>End-to-End Digital</span>
              <span>Development Services</span>
            </h2>
          </div>
          <p className={styles.description}>
            From idea to launch, we design, build and scale powerful digital
            products tailored to your business goals.
          </p>
        </div>

        <ul className={styles.grid}>
          {homepageServices.map((service) => (
            <ServiceCard key={service.href} service={service} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

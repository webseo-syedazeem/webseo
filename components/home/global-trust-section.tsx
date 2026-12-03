import { Container } from "@/components/ui";
import {
  coverageCountries,
  getRenderableTestimonials,
} from "@/config/global-trust";

import { CountryFlag } from "./country-flag";
import styles from "./global-trust-section.module.css";
import { TestimonialSlider } from "./testimonial-slider";

export function GlobalTrustSection() {
  const renderableTestimonials = getRenderableTestimonials(
    process.env.NODE_ENV === "production",
  );

  return (
    <section
      aria-labelledby="global-trust-heading"
      className={`${styles.section} theme-light`}
      id="global-trust"
    >
      <Container size="xl">
        <div className={styles.layout}>
          <h2 className={styles.heading} id="global-trust-heading">
            <span>Trusted by Businesses</span>
            <span>Around the World</span>
          </h2>

          <ul aria-label="Country coverage" className={styles.countries}>
            {coverageCountries.map((country) => (
              <li className={styles.country} key={country.name}>
                <CountryFlag
                  className={styles.flag}
                  code={country.flag}
                  name={country.name}
                />
                <span>{country.name}</span>
              </li>
            ))}
          </ul>

          <div className={styles.testimonialArea}>
            <TestimonialSlider testimonials={renderableTestimonials} />
          </div>
        </div>
      </Container>
    </section>
  );
}

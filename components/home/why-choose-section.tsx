import { Container } from "@/components/ui";
import { whyChooseFeatures } from "@/config/why-choose";

import { WhyChooseFeature } from "./why-choose-feature";
import styles from "./why-choose-section.module.css";

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className={`${styles.section} theme-light`}
      id="why-choose"
    >
      <Container size="xl">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Why Choose WebSEO</p>
            <h2 className={styles.heading} id="why-choose-heading">
              <span>A Reliable Technology</span>
              <span>Partner for Growth</span>
            </h2>
          </div>

          <ul className={styles.features}>
            {whyChooseFeatures.map((feature) => (
              <WhyChooseFeature feature={feature} key={feature.title} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

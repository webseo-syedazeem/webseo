import { Container } from "@/components/ui";
import { processSteps } from "@/config/process";

import styles from "./process-section.module.css";
import { ProcessStep } from "./process-step";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className={`${styles.section} theme-dark`}
      id="process"
    >
      <Container size="xl">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Our Process</p>
            <h2 className={styles.heading} id="process-heading">
              A Simple &amp; Transparent Development Process
            </h2>
          </div>

          <ol className={styles.steps}>
            {processSteps.map((step, index) => (
              <ProcessStep
                isLast={index === processSteps.length - 1}
                key={step.title}
                step={step}
              />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

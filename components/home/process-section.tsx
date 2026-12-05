import type { CSSProperties } from "react";

import { Container } from "@/components/ui";
import { processSteps, type ProcessStep as ProcessStepData } from "@/config/process";

import styles from "./process-section.module.css";
import { ProcessStep } from "./process-step";

type ProcessSectionProps = {
  eyebrow?: string;
  heading?: string;
  numbered?: boolean;
  steps?: readonly ProcessStepData[];
};

export function ProcessSection({
  eyebrow = "Our Process",
  heading = "A Simple & Transparent Development Process",
  numbered = false,
  steps = processSteps,
}: ProcessSectionProps) {
  return (
    <section
      aria-labelledby="process-heading"
      className={`${styles.section} theme-dark`}
      id="process"
    >
      <Container size="xl">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 className={styles.heading} id="process-heading">
              {heading}
            </h2>
          </div>

          <ol
            className={styles.steps}
            style={{ "--step-count": steps.length } as CSSProperties}
          >
            {steps.map((step, index) => (
              <ProcessStep
                isLast={index === steps.length - 1}
                key={step.title}
                number={numbered ? index + 1 : undefined}
                step={step}
              />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

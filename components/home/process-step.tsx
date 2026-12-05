import type { ProcessStep as ProcessStepData } from "@/config/process";

import { ProcessArrow, ProcessIcon } from "./process-icons";
import styles from "./process-section.module.css";

type ProcessStepProps = {
  step: ProcessStepData;
  isLast: boolean;
  number?: number;
};

export function ProcessStep({ step, isLast, number }: ProcessStepProps) {
  return (
    <li className={styles.step}>
      <div className={styles.iconShell}>
        <ProcessIcon className={styles.icon} name={step.icon} />
      </div>

      <div className={styles.stepCopy}>
        <h3 className={styles.stepTitle}>
          {number ? `${number}. ` : null}
          {step.title}
        </h3>
        <p className={styles.stepDescription}>{step.description}</p>
      </div>

      {!isLast ? <ProcessArrow className={styles.connector} /> : null}
    </li>
  );
}

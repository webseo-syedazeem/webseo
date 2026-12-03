import type { WhyChooseFeature as WhyChooseFeatureData } from "@/config/why-choose";

import { WhyChooseIcon } from "./why-choose-icons";
import styles from "./why-choose-section.module.css";

type WhyChooseFeatureProps = {
  feature: WhyChooseFeatureData;
};

export function WhyChooseFeature({ feature }: WhyChooseFeatureProps) {
  return (
    <li className={styles.feature}>
      <WhyChooseIcon className={styles.icon} name={feature.icon} />
      <div className={styles.featureCopy}>
        <h3 className={styles.featureTitle}>{feature.title}</h3>
        <p className={styles.featureDescription}>
          <span>{feature.description[0]}</span>
          <span>{feature.description[1]}</span>
        </p>
      </div>
    </li>
  );
}

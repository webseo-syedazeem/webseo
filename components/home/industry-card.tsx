import Link from "next/link";

import type { IndustryItem } from "@/config/industries";

import { IndustryIcon } from "./industry-icons";
import styles from "./industries-section.module.css";

type IndustryCardProps = {
  industry: IndustryItem;
};

export function IndustryCard({ industry }: IndustryCardProps) {
  return (
    <li className={styles.cardItem}>
      <Link className={styles.card} href={industry.href}>
        <span className={styles.iconFrame}>
          <IndustryIcon className={styles.icon} name={industry.icon} />
        </span>
        <h3 className={styles.cardTitle}>{industry.title}</h3>
        <p className={styles.cardDescription}>({industry.description})</p>
      </Link>
    </li>
  );
}

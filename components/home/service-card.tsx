import Link from "next/link";

import type { ServiceItem } from "@/config/services";

import { ServiceArrowIcon, ServiceIcon } from "./service-icons";
import styles from "./services-section.module.css";

type ServiceCardProps = {
  service: ServiceItem;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <li className={styles.cardItem}>
      <Link className={styles.card} href={service.href}>
        <ServiceIcon className={styles.serviceIcon} name={service.icon} />
        <h3 className={styles.cardTitle}>{service.title}</h3>
        <ServiceArrowIcon className={styles.cardArrow} />
      </Link>
    </li>
  );
}

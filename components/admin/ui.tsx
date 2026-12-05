import type { ReactNode } from "react";

import { FeatureIcon, type FeatureIconName } from "@/components/icons/feature-icon";

import styles from "./admin.module.css";

export function PageHeader({
  actions,
  description,
  eyebrow,
  title,
}: {
  actions?: ReactNode;
  description?: ReactNode;
  eyebrow?: string;
  title: string;
}) {
  return (
    <header className={styles.pageHeader}>
      <div>
        {eyebrow ? <p className={styles.pageEyebrow}>{eyebrow}</p> : null}
        <h1 className={styles.pageTitle}>{title}</h1>
        {description ? <p className={styles.pageDescription}>{description}</p> : null}
      </div>
      {actions ? <div className={styles.pageActions}>{actions}</div> : null}
    </header>
  );
}

export function Card({
  actions,
  children,
  title,
  bodyless = false,
}: {
  actions?: ReactNode;
  children: ReactNode;
  title?: string;
  bodyless?: boolean;
}) {
  return (
    <section className={styles.card}>
      {title ? (
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>{title}</h2>
          {actions}
        </div>
      ) : null}
      {bodyless ? children : <div className={styles.cardBody}>{children}</div>}
    </section>
  );
}

export function StatCard({ icon, label, value }: { icon: FeatureIconName; label: string; value: number | string }) {
  return (
    <div className={`${styles.card} ${styles.stat}`}>
      <span className={styles.statIcon}>
        <FeatureIcon name={icon} />
      </span>
      <div>
        <p className={styles.statValue}>{value}</p>
        <p className={styles.statLabel}>{label}</p>
      </div>
    </div>
  );
}

export function EmptyState({
  action,
  description,
  icon = "file",
  title,
}: {
  action?: ReactNode;
  description: string;
  icon?: FeatureIconName;
  title: string;
}) {
  return (
    <div className={styles.empty}>
      <FeatureIcon name={icon} />
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}

export function DbError() {
  return (
    <p className="notice notice-error" role="alert">
      Could not reach the database. Check that MONGODB_URI is set and the MongoDB Atlas network access allows
      this server.
    </p>
  );
}

export { styles as adminStyles };

import { Container } from "@/components/ui";

import styles from "./page-skeleton.module.css";

/** Lightweight placeholder shown while a dynamic page streams in. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className={styles.skeleton} role="status">
      <section className={`${styles.hero} theme-dark`}>
        <Container size="xl">
          <span className={styles.lineShort} />
          <span className={styles.lineTitle} />
          <span className={styles.lineTitle} />
          <span className={styles.line} />
        </Container>
      </section>
      <section className={`${styles.body} theme-light`}>
        <Container size="xl">
          <div className={styles.grid}>
            {Array.from({ length: 6 }, (_, index) => (
              <span className={styles.card} key={index} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

import { ButtonLink, Container } from "@/components/ui";

import styles from "./final-cta-section.module.css";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 20 20"
    >
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className={`${styles.section} theme-dark`}
    >
      <Container size="xl">
        <div className={styles.banner}>
          <div aria-hidden="true" className={styles.graphic}>
            <span className={styles.graphicBarLarge} />
            <span className={styles.graphicBarSmall} />
          </div>

          <div className={styles.copy}>
            <h2 className={styles.heading} id="final-cta-heading">
              Let&apos;s Build Your Next Big Idea
            </h2>
            <p className={styles.description}>
              Have a project in mind? Get a free consultation and see how we
              can turn your idea into a powerful digital solution.
            </p>
          </div>

          <ButtonLink
            className={styles.button}
            href="/contact#consultation"
            size="lg"
            variant="subtle"
          >
            <span>Get a Free Consultation</span>
            <ArrowIcon />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

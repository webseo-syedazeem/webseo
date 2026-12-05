import Link from "next/link";

import { buttonStyles, Container } from "@/components/ui";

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

type CtaAction = {
  href: string;
  label: string;
};

type FinalCtaSectionProps = {
  description?: string;
  heading?: string;
  primaryAction?: CtaAction;
  secondaryAction?: CtaAction;
};

export function FinalCtaSection({
  description = "Have a project in mind? Get a free consultation and see how we can turn your idea into a powerful digital solution.",
  heading = "Let's Build Your Next Big Idea",
  primaryAction = { href: "/contact#consultation", label: "Get a Free Consultation" },
  secondaryAction,
}: FinalCtaSectionProps) {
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
              {heading}
            </h2>
            <p className={styles.description}>{description}</p>
          </div>

          <div className={styles.actions}>
            <Link
              className={buttonStyles({
                className: styles.button,
                size: "lg",
                variant: "subtle",
              })}
              href={primaryAction.href}
            >
              <span>{primaryAction.label}</span>
              <ArrowIcon />
            </Link>
            {secondaryAction ? (
              <Link
                className={buttonStyles({
                  className: styles.secondaryButton,
                  size: "lg",
                  variant: "outline",
                })}
                href={secondaryAction.href}
              >
                {secondaryAction.label}
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

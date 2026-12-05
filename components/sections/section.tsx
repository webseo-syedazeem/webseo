import type { ReactNode } from "react";

import { Container } from "@/components/ui";

import styles from "./sections.module.css";

type SectionTone = "dark" | "light" | "muted";

const toneClasses: Record<SectionTone, string> = {
  dark: `${styles.sectionDark} theme-dark`,
  light: `${styles.sectionLight} theme-light`,
  muted: `${styles.sectionMuted} theme-light`,
};

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  tone?: SectionTone;
};

/** Full-width band with the shared vertical rhythm and theme. */
export function Section({ children, className = "", id, labelledBy, tone = "light" }: SectionProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`${styles.section} ${toneClasses[tone]} ${className}`}
      id={id}
    >
      <Container size="xl">{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  action?: ReactNode;
  align?: "split" | "stacked" | "centered";
  description?: ReactNode;
  divider?: boolean;
  eyebrow?: string;
  id: string;
  title: ReactNode;
};

/** Eyebrow + heading with the description beside it (reference layout). */
export function SectionHeader({
  action,
  align = "split",
  description,
  divider = false,
  eyebrow,
  id,
  title,
}: SectionHeaderProps) {
  const heading = (
    <div>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 className={styles.heading} id={id}>
        {title}
      </h2>
    </div>
  );

  if (align !== "split") {
    return (
      <div className={`${styles.headerStacked} ${align === "centered" ? styles.headerCentered : ""}`}>
        {heading}
        {description ? <p className={styles.headerDescription}>{description}</p> : null}
        {action}
      </div>
    );
  }

  return (
    <div className={`${styles.headerRow} ${divider ? styles.headerRowSplit : ""}`}>
      {heading}
      {action ? (
        <div className={styles.headerAction}>{action}</div>
      ) : description ? (
        <p className={styles.headerDescription}>{description}</p>
      ) : null}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

import { buttonStyles, Container } from "@/components/ui";
import { homeHero } from "@/config/home";

import { ArrowRightIcon, TrustIcon } from "./hero-icons";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={`${styles.hero} theme-dark`} aria-labelledby="hero-title">
      <Container className={styles.container} size="xl">
        <div className={styles.mainBanner}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>{homeHero.eyebrow}</p>
            <h1 className={styles.title} id="hero-title">
              {homeHero.heading.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <span>
                &amp; <strong>{homeHero.accentHeading}</strong>
              </span>
            </h1>
            <p className={styles.description}>{homeHero.description}</p>
            <div className={styles.actions}>
              <Link
                className={buttonStyles({ className: styles.primaryAction })}
                href={homeHero.primaryAction.href}
              >
                {homeHero.primaryAction.label}
                <ArrowRightIcon className={styles.actionIcon} />
              </Link>
              <Link
                className={buttonStyles({
                  className: styles.secondaryAction,
                  variant: "outline",
                })}
                href={homeHero.secondaryAction.href}
              >
                {homeHero.secondaryAction.label}
                <ArrowRightIcon className={styles.actionIcon} />
              </Link>
            </div>
          </div>

          <div className={styles.visual}>
            <div className={styles.imageFrame}>
              <Image
                alt="Software development team collaborating on code and product design"
                className={styles.image}
                fill
                priority
                sizes="(max-width: 63.999rem) 100vw, 58vw"
                src="/images/home/hero-team.webp"
                unoptimized
              />
            </div>
          </div>
        </div>

        <ul className={styles.trustRow} aria-label="Company highlights">
          {homeHero.trustHighlights.map((highlight) => (
            <li className={styles.trustItem} key={highlight.lines.join(" ")}>
              <TrustIcon className={styles.trustIcon} name={highlight.icon} />
              <span className={styles.trustText}>
                <span>{highlight.lines[0]}</span>
                <span>{highlight.lines[1]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

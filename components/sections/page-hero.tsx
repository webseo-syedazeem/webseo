import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowIcon, ChevronIcon, FeatureIcon, type FeatureIconName } from "@/components/icons/feature-icon";
import { buttonStyles, Container, ResponsiveImage } from "@/components/ui";

import { JsonLd, breadcrumbJsonLd } from "./json-ld";
import styles from "./page-hero.module.css";

export type Crumb = { href: string; label: string };

type HeroAction = { href: string; label: string; icon?: "arrow" | "chat" };

type PageHeroProps = {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  /** Words at the end of the title highlighted in orange. */
  accent?: string;
  description: ReactNode;
  highlights?: readonly { icon: FeatureIconName; label: string }[];
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /** `width` marks a static image that has pre-built smaller copies. */
  image?: { src: string; alt: string; width?: number };
  /** Shown in the visual panel when there is no image. */
  visualIcon?: FeatureIconName;
  visualLabel?: string;
};

export function PageHero({
  accent,
  breadcrumbs,
  description,
  eyebrow,
  highlights,
  image,
  primaryAction,
  secondaryAction,
  title,
  visualIcon = "code",
  visualLabel,
}: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className={`${styles.hero} theme-dark`}>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Container className={styles.container} size="xl">
        <div className={styles.content}>
          <nav aria-label="Breadcrumb">
            <ol className={styles.breadcrumbs}>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.href}>
                    {isLast ? (
                      <span aria-current="page">{crumb.label}</span>
                    ) : (
                      <>
                        <Link href={crumb.href}>{crumb.label}</Link>
                        <ChevronIcon className={styles.crumbIcon} />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h1 className={styles.title} id="page-title">
            {title}
            {accent ? (
              <>
                {" "}
                <strong>{accent}</strong>
              </>
            ) : null}
          </h1>
          <div className={styles.description}>{description}</div>

          {highlights && highlights.length > 0 ? (
            <ul className={styles.highlights} aria-label="Highlights">
              {highlights.map((highlight) => (
                <li key={highlight.label}>
                  <FeatureIcon className={styles.highlightIcon} name={highlight.icon} />
                  <span>{highlight.label}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {primaryAction || secondaryAction ? (
            <div className={styles.actions}>
              {primaryAction ? (
                <Link className={buttonStyles({ size: "lg" })} href={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowIcon />
                </Link>
              ) : null}
              {secondaryAction ? (
                <Link
                  className={buttonStyles({ className: styles.secondaryAction, size: "lg", variant: "outline" })}
                  href={secondaryAction.href}
                >
                  {secondaryAction.icon === "chat" ? <FeatureIcon name="chat" /> : null}
                  {secondaryAction.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className={styles.visual} aria-hidden={image ? undefined : true}>
          {image ? (
            <div className={styles.imageFrame}>
              {image.width ? (
                  <ResponsiveImage
                    alt={image.alt}
                    className={styles.image}
                    priority
                    sizes="(max-width: 63.999rem) 100vw, 50vw"
                    src={image.src}
                    width={image.width}
                  />
                ) : (
                  <Image
                    alt={image.alt}
                    className={styles.image}
                    fetchPriority="high"
                    fill
                    loading="eager"
                    sizes="(max-width: 63.999rem) 100vw, 50vw"
                    src={image.src}
                    unoptimized={image.src.endsWith(".webp")}
                  />
                )}
            </div>
          ) : (
            <div className={styles.graphic}>
              <span className={styles.graphicGrid} />
              <span className={styles.graphicTile}>
                <FeatureIcon name={visualIcon} />
              </span>
              {visualLabel ? <span className={styles.graphicLabel}>{visualLabel}</span> : null}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

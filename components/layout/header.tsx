import Link from "next/link";

import { Container, buttonStyles } from "@/components/ui";
import { mainNavigation as navigation } from "@/config/navigation";
import { getSiteSettings, phoneHref } from "@/lib/data/settings";

import { DesktopNavigation } from "./desktop-navigation";
import styles from "./header.module.css";
import { MobileNavigation } from "./mobile-navigation";


function BrandLogo() {
  return (
    <Link
      aria-label="WebSEO home"
      className={styles.logo}
      href="/"
    >
      <span aria-hidden="true" className={styles.logoMark}>
        <span />
        <span />
        <span />
      </span>
      <span className={styles.logoText}>
        Web<span>SEO</span>
      </span>
    </Link>
  );
}

export async function Header() {
  const { phone } = await getSiteSettings();

  return (
    <header className={`${styles.header} theme-dark`}>
      <Container className={styles.headerInner} size="xl">
        <BrandLogo />
        <DesktopNavigation navigation={navigation} />
        <div className={styles.desktopActions}>
          {phone ? (
            <a className={styles.phoneLink} href={phoneHref(phone)}>
              <span aria-hidden="true" className={styles.phoneIcon} />
              {phone}
            </a>
          ) : null}
          <Link
            className={buttonStyles({ className: styles.quoteButton, size: "sm" })}
            href="/contact#quote"
          >
            Get a Free Quote
            <svg
              aria-hidden="true"
              className={styles.arrowIcon}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </Link>
        </div>
        <MobileNavigation navigation={navigation} />
      </Container>
    </header>
  );
}

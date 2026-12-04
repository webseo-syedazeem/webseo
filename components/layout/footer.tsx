import Link from "next/link";

import { Container } from "@/components/ui";
import { contactConfig } from "@/config/contact";
import {
  footerIndustryLinks,
  footerQuickLinks,
  footerServiceLinks,
  footerSocialPlatforms,
  type FooterSocialPlatform,
} from "@/config/footer";

import { ContactIcon, SocialIcon, WorldMapGraphic } from "./footer-icons";
import styles from "./footer.module.css";

type FooterLink = {
  href: string;
  label: string;
};

function FooterLogo() {
  return (
    <Link aria-label="WebSEO home" className={styles.logo} href="/">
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

function FooterNavigation({
  heading,
  id,
  links,
}: {
  heading: string;
  id: string;
  links: readonly FooterLink[];
}) {
  return (
    <nav aria-labelledby={id} className={styles.column}>
      <h2 className={styles.columnHeading} id={id}>
        {heading}
      </h2>
      <ul className={styles.linkList}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SocialItem({ platform }: { platform: FooterSocialPlatform }) {
  const href = contactConfig.social[platform];
  const label = platform === "x" ? "X (Twitter)" : platform[0].toUpperCase() + platform.slice(1);

  if (href) {
    return (
      <a aria-label={`WebSEO on ${label}`} className={styles.socialLink} href={href} rel="noreferrer" target="_blank">
        <SocialIcon platform={platform} />
      </a>
    );
  }

  return (
    <span
      aria-label={`${label} profile pending verification`}
      className={`${styles.socialLink} ${styles.socialUnavailable}`}
      role="img"
      title={`${label} URL pending verification`}
    >
      <SocialIcon platform={platform} />
    </span>
  );
}

export function Footer() {
  const phoneIsPublishable = contactConfig.phone.isVerified;
  const emailIsPublishable = contactConfig.email.isVerified && contactConfig.email.href;
  const locationIsPublishable = contactConfig.location.isVerified && contactConfig.location.display;

  return (
    <footer className={`${styles.footer} theme-dark`}>
      <Container size="xl">
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <FooterLogo />
            <p className={styles.description}>
              A global technology company delivering websites, software, mobile
              apps and AI solutions to businesses worldwide.
            </p>
            <div aria-label="WebSEO social profiles" className={styles.socials}>
              {footerSocialPlatforms.map((platform) => (
                <SocialItem key={platform} platform={platform} />
              ))}
            </div>
          </div>

          <FooterNavigation heading="Quick Links" id="footer-quick-links" links={footerQuickLinks} />
          <FooterNavigation heading="Services" id="footer-services" links={footerServiceLinks} />
          <FooterNavigation heading="Industries" id="footer-industries" links={footerIndustryLinks} />

          <section aria-labelledby="footer-contact" className={`${styles.column} ${styles.contactColumn}`}>
            <div className={styles.contactCopy}>
              <h2 className={styles.columnHeading} id="footer-contact">
                Contact Us
              </h2>
              <address className={styles.contactList}>
                <div className={styles.contactRow}>
                  <ContactIcon name="phone" />
                  {phoneIsPublishable ? (
                    <a href={contactConfig.phone.href}>{contactConfig.phone.display}</a>
                  ) : (
                    <span>Phone pending verification</span>
                  )}
                </div>
                <div className={styles.contactRow}>
                  <ContactIcon name="email" />
                  {emailIsPublishable ? (
                    <a href={contactConfig.email.href ?? undefined}>{contactConfig.email.display}</a>
                  ) : (
                    <span>Email pending verification</span>
                  )}
                </div>
                <div className={styles.contactRow}>
                  <ContactIcon name="location" />
                  <span>{locationIsPublishable ? contactConfig.location.display : "Location pending verification"}</span>
                </div>
              </address>
            </div>
            <WorldMapGraphic className={styles.worldMap} />
          </section>
        </div>
      </Container>
    </footer>
  );
}

import { cacheLife } from "next/cache";
import Link from "next/link";

import { Container } from "@/components/ui";
import {
  footerIndustryLinks,
  footerQuickLinks,
  footerServiceLinks,
} from "@/config/navigation";
import {
  getSiteSettings,
  phoneHref,
  socialPlatforms,
  type SocialPlatform,
} from "@/lib/data/settings";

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

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const socialLabels: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  x: "X (Twitter)",
  youtube: "YouTube",
};

export async function Footer() {
  const settings = await getSiteSettings();
  const socials = socialPlatforms.filter((platform) => settings.social[platform]);
  const hasContact = Boolean(settings.phone || settings.email || settings.address);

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
            <p className={styles.copyright}>
              © <CopyrightYear /> {settings.siteName}. All rights reserved.
            </p>
            {socials.length > 0 ? (
              <div aria-label="WebSEO social profiles" className={styles.socials}>
                {socials.map((platform) => (
                  <a
                    aria-label={`WebSEO on ${socialLabels[platform]}`}
                    className={styles.socialLink}
                    href={settings.social[platform]}
                    key={platform}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <SocialIcon platform={platform} />
                  </a>
                ))}
              </div>
            ) : null}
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
                {settings.phone ? (
                  <div className={styles.contactRow}>
                    <ContactIcon name="phone" />
                    <a href={phoneHref(settings.phone)}>{settings.phone}</a>
                  </div>
                ) : null}
                {settings.email ? (
                  <div className={styles.contactRow}>
                    <ContactIcon name="email" />
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </div>
                ) : null}
                {settings.address ? (
                  <div className={styles.contactRow}>
                    <ContactIcon name="location" />
                    <span>{settings.address}</span>
                  </div>
                ) : null}
                {!hasContact ? (
                  <div className={styles.contactRow}>
                    <ContactIcon name="email" />
                    <Link href="/contact">Send us a message</Link>
                  </div>
                ) : null}
              </address>
            </div>
            <WorldMapGraphic className={styles.worldMap} />
          </section>
        </div>
      </Container>
    </footer>
  );
}

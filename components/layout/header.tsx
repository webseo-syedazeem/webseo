import Link from "next/link";

import { Container, buttonStyles } from "@/components/ui";
import { contactConfig } from "@/config/contact";

import {
  DesktopNavigation,
  type NavigationItem,
} from "./desktop-navigation";
import styles from "./header.module.css";
import { MobileNavigation } from "./mobile-navigation";

const navigation: NavigationItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services", label: "All Services" },
      {
        href: "/services/website-development",
        label: "Website Development",
      },
      {
        href: "/services/custom-software-development",
        label: "Custom Software Development",
      },
      {
        href: "/services/mobile-app-development",
        label: "Mobile App Development",
      },
      { href: "/services/ai-automation", label: "AI & Automation" },
      { href: "/services/e-commerce", label: "E-Commerce Solutions" },
      { href: "/services/ui-ux-design", label: "UI/UX Design" },
    ],
  },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions", label: "All Solutions" },
      { href: "/services/website-development", label: "Web Solutions" },
      {
        href: "/services/custom-software-development",
        label: "Software Solutions",
      },
      {
        href: "/services/mobile-app-development",
        label: "Mobile Solutions",
      },
      { href: "/services/ai-automation", label: "AI & Automation" },
      { href: "/services/e-commerce", label: "E-Commerce" },
    ],
  },
  {
    href: "/industries",
    label: "Industries",
    children: [
      { href: "/industries", label: "All Industries" },
      { href: "/industries/education", label: "Education" },
      { href: "/industries/healthcare", label: "Healthcare" },
      {
        href: "/industries/retail-e-commerce",
        label: "Retail & E-Commerce",
      },
      { href: "/industries/finance-banking", label: "Finance & Banking" },
      { href: "/industries/logistics-fleet", label: "Logistics & Fleet" },
      { href: "/industries/manufacturing", label: "Manufacturing" },
    ],
  },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function BrandLogo() {
  return (
    <Link
      aria-label="WebSEO home (temporary wordmark)"
      className={styles.logo}
      href="/"
      title="Temporary WebSEO wordmark"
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

export function Header() {
  return (
    <header className={`${styles.header} theme-dark`}>
      <Container className={styles.headerInner} size="xl">
        <BrandLogo />
        <DesktopNavigation navigation={navigation} />
        <div className={styles.desktopActions}>
          <a
            className={styles.phoneLink}
            data-contact-status={
              contactConfig.phone.isVerified ? "verified" : "development-placeholder"
            }
            href={contactConfig.phone.href}
            title="Temporary development phone number"
          >
            <span aria-hidden="true" className={styles.phoneIcon} />
            {contactConfig.phone.display}
          </a>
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

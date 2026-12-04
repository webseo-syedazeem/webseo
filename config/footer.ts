export const footerQuickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerServiceLinks = [
  { href: "/services/website-development", label: "Website Development" },
  {
    href: "/services/custom-software-development",
    label: "Software Development",
  },
  { href: "/services/mobile-app-development", label: "Mobile App Development" },
  { href: "/services/ai-automation", label: "AI & Automation" },
  { href: "/services/e-commerce", label: "E-Commerce Solutions" },
] as const;

export const footerIndustryLinks = [
  { href: "/industries/education", label: "Education" },
  { href: "/industries/healthcare", label: "Healthcare" },
  { href: "/industries/retail-e-commerce", label: "Retail & POS" },
  { href: "/industries/finance-banking", label: "Finance" },
  { href: "/industries/logistics-fleet", label: "Logistics" },
  { href: "/industries/manufacturing", label: "Manufacturing" },
] as const;

export const footerSocialPlatforms = [
  "linkedin",
  "facebook",
  "instagram",
  "youtube",
  "x",
] as const;

export type FooterSocialPlatform = (typeof footerSocialPlatforms)[number];

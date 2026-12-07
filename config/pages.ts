import { industries, industryHref } from "./industries";
import { serviceHref, services } from "./services";
import { siteConfig } from "./site";

/**
 * Every page whose SEO can be edited from Admin → Pages SEO.
 * `title`/`description`/`keywords` are the built-in defaults used until
 * the page is customised in the dashboard.
 */
export type SeoPageEntry = {
  path: string;
  label: string;
  group: "Main pages" | "Services" | "Industries";
  title: string;
  description: string;
  keywords: readonly string[];
};

export const seoPages: readonly SeoPageEntry[] = [
  {
    path: "/",
    label: "Home",
    group: "Main pages",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    keywords: ["software development company", "website development", "mobile app development", "AI solutions"],
  },
  {
    path: "/services",
    label: "Services",
    group: "Main pages",
    title: "Our Services",
    description:
      "Website development, custom software, mobile apps, AI & automation, e-commerce and UI/UX design — end-to-end digital services to build, grow and transform your business.",
    keywords: ["digital services", "software development services", "web development services"],
  },
  {
    path: "/solutions",
    label: "Solutions",
    group: "Main pages",
    title: "Business Software Solutions",
    description:
      "Ready-to-customise business solutions — school, hospital, POS, fintech, fleet and manufacturing ERP systems built for your industry.",
    keywords: ["business software solutions", "ERP solutions", "management systems"],
  },
  {
    path: "/industries",
    label: "Industries",
    group: "Main pages",
    title: "Industries We Serve",
    description:
      "Digital solutions for education, healthcare, retail, finance, logistics and manufacturing — reliable, scalable technology for every industry.",
    keywords: ["industry software solutions", "education software", "healthcare software", "retail software"],
  },
  {
    path: "/portfolio",
    label: "Portfolio",
    group: "Main pages",
    title: "Portfolio — Sample Solutions",
    description:
      "Sample website, software and mobile app concepts that show the kind of solutions we design and build.",
    keywords: ["portfolio", "sample solutions", "software projects"],
  },
  {
    path: "/blog",
    label: "Blog",
    group: "Main pages",
    title: "Blog — Insights on Web, Software & AI",
    description:
      "Guides, tips and insights on website development, software, mobile apps, SEO and AI for growing businesses.",
    keywords: ["tech blog", "web development blog", "software development tips"],
  },
  {
    path: "/about",
    label: "About",
    group: "Main pages",
    title: "About Us",
    description:
      "WebSEO is a global technology company delivering websites, software, mobile apps and AI solutions to businesses worldwide.",
    keywords: ["about WebSEO", "software company", "technology partner"],
  },
  {
    path: "/contact",
    label: "Contact",
    group: "Main pages",
    title: "Contact Us — Get a Free Quote",
    description:
      "Tell us about your project and get a free consultation and quote for your website, software, mobile app or AI solution.",
    keywords: ["contact", "free quote", "free consultation"],
  },
  ...services.map((service) => ({
    path: serviceHref(service.slug),
    label: service.title,
    group: "Services" as const,
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
  })),
  ...industries.map((industry) => ({
    path: industryHref(industry.slug),
    label: industry.title,
    group: "Industries" as const,
    title: industry.seo.title,
    description: industry.seo.description,
    keywords: industry.seo.keywords,
  })),
];

export function getSeoPage(path: string) {
  return seoPages.find((page) => page.path === path);
}

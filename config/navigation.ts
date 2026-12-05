import { industries, industryHref } from "./industries";
import { serviceHref, services } from "./services";

export type NavigationLink = {
  href: string;
  label: string;
};

export type NavigationItem = NavigationLink & {
  children?: NavigationLink[];
};

/** Main menu — header (desktop + mobile) reads from here. */
export const mainNavigation: NavigationItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services", label: "All Services" },
      ...services.map((service) => ({
        href: serviceHref(service.slug),
        label: service.title,
      })),
    ],
  },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions", label: "All Solutions" },
      ...industries.map((industry) => ({
        href: industryHref(industry.slug),
        label: industry.solution.name,
      })),
    ],
  },
  {
    href: "/industries",
    label: "Industries",
    children: [
      { href: "/industries", label: "All Industries" },
      ...industries.map((industry) => ({
        href: industryHref(industry.slug),
        label: industry.title,
      })),
    ],
  },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerQuickLinks: NavigationLink[] = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const footerServiceLinks: NavigationLink[] = services.map((service) => ({
  href: serviceHref(service.slug),
  label: service.title,
}));

export const footerIndustryLinks: NavigationLink[] = industries.map((industry) => ({
  href: industryHref(industry.slug),
  label: industry.title,
}));

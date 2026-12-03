export type TrustIconName = "globe" | "experience" | "projects" | "satisfaction";

export const homeHero = {
  eyebrow: "Global Software Development Company",
  heading: ["We Build Websites,", "Software, Mobile Apps"],
  accentHeading: "AI Solutions",
  description:
    "End-to-end digital solutions for startups, businesses and enterprises worldwide.",
  primaryAction: {
    label: "Book a Free Consultation",
    href: "/contact#consultation",
  },
  secondaryAction: {
    label: "View Our Work",
    href: "/portfolio",
  },
  trustHighlights: [
    {
      icon: "globe" as const,
      lines: ["Serving USA, UK,", "Canada & Australia"],
    },
    {
      icon: "experience" as const,
      lines: ["10+ Years", "of Experience"],
    },
    {
      icon: "projects" as const,
      lines: ["500+", "Projects Delivered"],
    },
    {
      icon: "satisfaction" as const,
      lines: ["98%", "Client Satisfaction"],
    },
  ],
} as const;

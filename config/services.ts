export type ServiceIconName =
  | "website"
  | "software"
  | "mobile"
  | "automation"
  | "commerce"
  | "design";

export type ServiceItem = {
  href: string;
  icon: ServiceIconName;
  title: string;
};

export const homepageServices: ServiceItem[] = [
  {
    href: "/services/website-development",
    icon: "website",
    title: "Website Development",
  },
  {
    href: "/services/custom-software-development",
    icon: "software",
    title: "Custom Software Development",
  },
  {
    href: "/services/mobile-app-development",
    icon: "mobile",
    title: "Mobile App Development",
  },
  {
    href: "/services/ai-automation",
    icon: "automation",
    title: "AI & Automation Solutions",
  },
  {
    href: "/services/e-commerce",
    icon: "commerce",
    title: "E-Commerce Solutions",
  },
  {
    href: "/services/ui-ux-design",
    icon: "design",
    title: "UI/UX Design",
  },
];

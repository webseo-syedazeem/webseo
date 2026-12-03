export type IndustryIconName =
  | "education"
  | "healthcare"
  | "retail"
  | "finance"
  | "logistics"
  | "manufacturing";

export type IndustryItem = {
  description: string;
  href: string;
  icon: IndustryIconName;
  title: string;
};

export const homepageIndustries: IndustryItem[] = [
  {
    description: "School & LMS",
    href: "/industries/education",
    icon: "education",
    title: "Education",
  },
  {
    description: "Hospital & Clinic",
    href: "/industries/healthcare",
    icon: "healthcare",
    title: "Healthcare",
  },
  {
    description: "Marts & Chains",
    href: "/industries/retail-e-commerce",
    icon: "retail",
    title: "Retail & POS",
  },
  {
    description: "Banking & Fintech",
    href: "/industries/finance-banking",
    icon: "finance",
    title: "Finance",
  },
  {
    description: "Tracking & Fleet",
    href: "/industries/logistics-fleet",
    icon: "logistics",
    title: "Logistics",
  },
  {
    description: "Production & ERP",
    href: "/industries/manufacturing",
    icon: "manufacturing",
    title: "Manufacturing",
  },
];

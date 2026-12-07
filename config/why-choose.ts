export type WhyChooseIconName =
  | "experience"
  | "scalable"
  | "support"
  | "security";

export type WhyChooseFeature = {
  title: string;
  description: readonly [string, string];
  icon: WhyChooseIconName;
  verificationStatus: "unverified";
};

export const whyChooseFeatures: readonly WhyChooseFeature[] = [
  {
    title: "Experienced Team",
    description: ["Skilled and experienced", "developers & designers"],
    icon: "experience",
    verificationStatus: "unverified",
  },
  {
    title: "Scalable Solutions",
    description: ["Built to grow with", "your business"],
    icon: "scalable",
    verificationStatus: "unverified",
  },
  {
    title: "Dedicated Support",
    description: ["Always here when", "you need us"],
    icon: "support",
    verificationStatus: "unverified",
  },
  {
    title: "Secure & Reliable",
    description: ["Enterprise-grade", "security & performance"],
    icon: "security",
    verificationStatus: "unverified",
  },
] as const;

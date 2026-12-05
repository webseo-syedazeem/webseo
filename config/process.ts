export type ProcessIconName =
  | "discover"
  | "plan"
  | "design"
  | "develop"
  | "launch"
  | "support";

export type ProcessStep = {
  title: string;
  description: string;
  icon: ProcessIconName;
};

export const serviceProcessSteps: readonly ProcessStep[] = [
  { title: "Discover", description: "Understand your goals & requirements.", icon: "discover" },
  { title: "Plan", description: "Create a clear strategy & roadmap.", icon: "plan" },
  { title: "Design", description: "Craft modern, user-focused designs.", icon: "design" },
  { title: "Develop", description: "Build with clean, scalable code.", icon: "develop" },
  { title: "Launch", description: "Test, deploy and get you live.", icon: "launch" },
  { title: "Support", description: "Ongoing maintenance and improvements.", icon: "support" },
] as const;

export const processSteps: readonly ProcessStep[] = [
  {
    title: "Discover",
    description: "Understand your goals & requirements.",
    icon: "discover",
  },
  {
    title: "Plan",
    description: "Define strategy, scope & timeline.",
    icon: "plan",
  },
  {
    title: "Develop",
    description: "Build with clean, scalable code.",
    icon: "develop",
  },
  {
    title: "Launch",
    description: "Deploy and ensure a smooth go-live.",
    icon: "launch",
  },
  {
    title: "Support",
    description: "Ongoing maintenance and improvements.",
    icon: "support",
  },
] as const;

export type ProcessIconName =
  | "discover"
  | "plan"
  | "develop"
  | "launch"
  | "support";

export type ProcessStep = {
  title: string;
  description: string;
  icon: ProcessIconName;
};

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

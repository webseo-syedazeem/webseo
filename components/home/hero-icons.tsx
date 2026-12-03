import type { SVGProps } from "react";

import type { TrustIconName } from "@/config/home";

type TrustIconProps = SVGProps<SVGSVGElement> & {
  name: TrustIconName;
};

export function TrustIcon({ name, ...props }: TrustIconProps) {
  const commonProps = {
    "aria-hidden": true,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.75,
    ...props,
  };

  if (name === "globe") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.2 2.5 3.4 5.5 3.4 9s-1.2 6.5-3.4 9c-2.2-2.5-3.4-5.5-3.4-9S9.8 5.5 12 3Z" />
      </svg>
    );
  }

  if (name === "experience") {
    return (
      <svg {...commonProps}>
        <path d="m12 3 2.1 1.5 2.6-.1.7 2.5 2.2 1.4-.8 2.5.8 2.5-2.2 1.4-.7 2.5-2.6-.1L12 21l-2.1-1.5-2.6.1-.7-2.5-2.2-1.4.8-2.5-.8-2.5 2.2-1.4.7-2.5 2.6.1L12 3Z" />
        <circle cx="12" cy="12" r="2.25" />
      </svg>
    );
  }

  if (name === "projects") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="7.5" r="2.5" />
        <circle cx="5.5" cy="9" r="2" />
        <circle cx="18.5" cy="9" r="2" />
        <path d="M7.5 19v-1.8a4.5 4.5 0 0 1 9 0V19M2.5 18v-1.2A3.3 3.3 0 0 1 5.8 13.5h1M21.5 18v-1.2a3.3 3.3 0 0 0-3.3-3.3h-1" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M12 3 20 6v5.5c0 4.6-3.2 7.8-8 9.5-4.8-1.7-8-4.9-8-9.5V6l8-3Z" />
      <path d="m8.5 12 2.2 2.2 4.8-5" />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      {...props}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

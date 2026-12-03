import type { SVGProps } from "react";

import type { ServiceIconName } from "@/config/services";

type ServiceIconProps = SVGProps<SVGSVGElement> & {
  name: ServiceIconName;
};

const iconProps = {
  "aria-hidden": true,
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.75,
};

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  if (name === "website") {
    return (
      <svg {...iconProps} {...props}>
        <rect x="3" y="4" width="18" height="16" rx="1.5" />
        <path d="M3 8h18M6.5 6h.01M9 6h.01" />
      </svg>
    );
  }

  if (name === "software") {
    return (
      <svg {...iconProps} {...props}>
        <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16" />
      </svg>
    );
  }

  if (name === "mobile") {
    return (
      <svg {...iconProps} {...props}>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M10 5h4M11 18.5h2" />
      </svg>
    );
  }

  if (name === "automation") {
    return (
      <svg {...iconProps} {...props}>
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <path d="M9.5 1.5v3M14.5 1.5v3M9.5 19.5v3M14.5 19.5v3M1.5 9.5h3M1.5 14.5h3M19.5 9.5h3M19.5 14.5h3M10 10h4v4h-4z" />
      </svg>
    );
  }

  if (name === "commerce") {
    return (
      <svg {...iconProps} {...props}>
        <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 7H6" />
        <circle cx="9.5" cy="20" r="1" />
        <circle cx="17.5" cy="20" r="1" />
      </svg>
    );
  }

  return (
    <svg {...iconProps} {...props}>
      <path d="m4 20 4.2-1 10.9-10.9a2.2 2.2 0 0 0-3.2-3.2L5 15.8 4 20Z" />
      <path d="m14.5 6.3 3.2 3.2M5 15.8l3.2 3.2" />
    </svg>
  );
}

export function ServiceArrowIcon(props: SVGProps<SVGSVGElement>) {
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

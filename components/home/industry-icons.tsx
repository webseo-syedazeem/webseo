import type { SVGProps } from "react";

import type { IndustryIconName } from "@/config/industries";

type IndustryIconProps = SVGProps<SVGSVGElement> & {
  name: IndustryIconName;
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

export function IndustryIcon({ name, ...props }: IndustryIconProps) {
  if (name === "education") {
    return (
      <svg {...iconProps} {...props}>
        <path d="m3 8.5 9-4.5 9 4.5-9 4.5-9-4.5Z" />
        <path d="M6.5 10.3V16c3.4 2.7 7.6 2.7 11 0v-5.7M21 9v6" />
      </svg>
    );
  }

  if (name === "healthcare") {
    return (
      <svg {...iconProps} {...props}>
        <path d="M12 20.5S4 16 4 9.5A4.5 4.5 0 0 1 12 6.7a4.5 4.5 0 0 1 8 2.8c0 6.5-8 11-8 11Z" />
        <path d="M12 8.5v5M9.5 11h5" />
      </svg>
    );
  }

  if (name === "retail") {
    return (
      <svg {...iconProps} {...props}>
        <path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 7H6" />
        <circle cx="9.5" cy="20" r="1" />
        <circle cx="17.5" cy="20" r="1" />
      </svg>
    );
  }

  if (name === "finance") {
    return (
      <svg {...iconProps} {...props}>
        <path d="m3 9 9-5 9 5M5 10.5h14M6.5 10.5v7M10.2 10.5v7M13.8 10.5v7M17.5 10.5v7M4 20h16" />
        <path d="M12 6.5v2" />
      </svg>
    );
  }

  if (name === "logistics") {
    return (
      <svg {...iconProps} {...props}>
        <path d="M3 6h11v10H3zM14 9h3.5l3.5 3.5V16h-7z" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    );
  }

  return (
    <svg {...iconProps} {...props}>
      <path d="M3 20V9l6 3V8l6 3V4h3v16H3Z" />
      <path d="M7 16h2M12 16h2M17 16h1" />
    </svg>
  );
}

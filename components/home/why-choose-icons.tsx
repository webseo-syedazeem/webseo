import type { SVGProps } from "react";

import type { WhyChooseIconName } from "@/config/why-choose";

type WhyChooseIconProps = SVGProps<SVGSVGElement> & {
  name: WhyChooseIconName;
};

const sharedProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 1.75,
  viewBox: "0 0 32 32",
} as const;

export function WhyChooseIcon({ name, ...props }: WhyChooseIconProps) {
  if (name === "experience") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="m16 3.5 3.86 7.82 8.64 1.26-6.25 6.09 1.48 8.6L16 23.2l-7.73 4.07 1.48-8.6-6.25-6.09 8.64-1.26L16 3.5Z" />
      </svg>
    );
  }

  if (name === "scalable") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="m16 3.75 11 5.5-11 5.5-11-5.5 11-5.5Z" />
        <path d="m5 15.25 11 5.5 11-5.5" />
        <path d="m5 21.25 11 5.5 11-5.5" />
      </svg>
    );
  }

  if (name === "support") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="M6.25 17v-2.5a9.75 9.75 0 0 1 19.5 0V17" />
        <path d="M8.25 15.5H7a2.5 2.5 0 0 0-2.5 2.5v3A2.5 2.5 0 0 0 7 23.5h1.25v-8Z" />
        <path d="M23.75 15.5H25a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5h-1.25v-8Z" />
        <path d="M24.75 23.5v.75A3.25 3.25 0 0 1 21.5 27.5h-3" />
        <path d="M18.5 27.5h-3" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" {...sharedProps} {...props}>
      <path d="M16 3.5c3.15 2.15 6.46 3.4 10 3.75v7.1c0 6.34-3.7 11.3-10 14.15-6.3-2.85-10-7.81-10-14.15v-7.1c3.54-.35 6.85-1.6 10-3.75Z" />
      <path d="m11.5 15.75 3 3 6-6.5" />
    </svg>
  );
}

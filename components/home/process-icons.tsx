import type { SVGProps } from "react";

import type { ProcessIconName } from "@/config/process";

type ProcessIconProps = SVGProps<SVGSVGElement> & {
  name: ProcessIconName;
};

const sharedProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  strokeWidth: 1.75,
  viewBox: "0 0 32 32",
} as const;

export function ProcessIcon({ name, ...props }: ProcessIconProps) {
  if (name === "discover") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="M11 6.5H7.75A1.75 1.75 0 0 0 6 8.25v18A1.75 1.75 0 0 0 7.75 28h16.5A1.75 1.75 0 0 0 26 26.25v-18a1.75 1.75 0 0 0-1.75-1.75H21" />
        <path d="M12.25 4h7.5v5h-7.5z" />
        <path d="M11 14h10M11 18.5h10M11 23h7" />
      </svg>
    );
  }

  if (name === "plan") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="m6 25.75 1.15-5.2L21.9 5.8a2.4 2.4 0 0 1 3.4 0l.9.9a2.4 2.4 0 0 1 0 3.4L11.45 24.85 6 25.75Z" />
        <path d="m19.75 7.95 4.3 4.3M7.15 20.55l4.3 4.3" />
      </svg>
    );
  }

  if (name === "develop") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="m11.25 8-7 8 7 8M20.75 8l7 8-7 8M18 5.5l-4 21" />
      </svg>
    );
  }

  if (name === "design") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <rect height="16" rx="1.75" width="24" x="4" y="5" />
        <path d="M12 27h8M16 21v6" />
        <path d="m13 15.5 6.5-6.5 2 2-6.5 6.5H13v-2Z" />
      </svg>
    );
  }

  if (name === "launch") {
    return (
      <svg aria-hidden="true" {...sharedProps} {...props}>
        <path d="M18.5 5.3c3.13-1.5 6.08-1.27 8.2-1-0.27 2.12-.5 5.07-2 8.2-1.83 3.83-5.03 6.38-8.45 8.25l-5-5c1.87-3.42 4.42-6.62 8.25-8.45Z" />
        <path d="M12.75 13.4 7.6 14.5 4 18.1l7.25 1.15M18.6 19.25l-1.1 5.15-3.6 3.6-1.15-7.25" />
        <circle cx="21.5" cy="9.5" r="2" />
        <path d="M8.25 22.75c-1.8.32-2.68 1.2-3 3 1.8-.32 2.68-1.2 3-3Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" {...sharedProps} {...props}>
      <path d="M6.25 17v-2.5a9.75 9.75 0 0 1 19.5 0V17" />
      <path d="M8.25 15.5H7A2.5 2.5 0 0 0 4.5 18v3A2.5 2.5 0 0 0 7 23.5h1.25v-8ZM23.75 15.5H25a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5h-1.25v-8Z" />
      <path d="M24.75 23.5v.75a3.25 3.25 0 0 1-3.25 3.25h-3M18.5 27.5h-3" />
    </svg>
  );
}

export function ProcessArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
      viewBox="0 0 32 16"
      {...props}
    >
      <path d="M2 8h27M23 2l6 6-6 6" />
    </svg>
  );
}

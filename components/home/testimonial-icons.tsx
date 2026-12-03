import type { SVGProps } from "react";

export function QuoteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path
        d="M9.5 5.5C6.4 7.1 4.75 9.7 4.75 13v4.5h5V13h-2c.15-1.8 1.1-3.25 2.85-4.35L9.5 5.5Zm9 0c-3.1 1.6-4.75 4.2-4.75 7.5v4.5h5V13h-2c.15-1.8 1.1-3.25 2.85-4.35L18.5 5.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function RatingStarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" {...props}>
      <path d="m10 1.75 2.42 4.9 5.4.79-3.91 3.8.92 5.38L10 14.08l-4.83 2.54.92-5.38-3.91-3.8 5.4-.79L10 1.75Z" />
    </svg>
  );
}

export function PauseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20" {...props}>
      <path d="M6.75 5.25v9.5M13.25 5.25v9.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
    </svg>
  );
}

export function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 20 20" {...props}>
      <path d="m7 5.25 7 4.75-7 4.75v-9.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.75" />
    </svg>
  );
}

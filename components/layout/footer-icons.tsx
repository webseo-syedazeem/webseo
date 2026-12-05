import type { SVGProps } from "react";

import type { SocialPlatform as FooterSocialPlatform } from "@/lib/data/settings";

type SocialIconProps = SVGProps<SVGSVGElement> & {
  platform: FooterSocialPlatform;
};

export function SocialIcon({ platform, ...props }: SocialIconProps) {
  if (platform === "linkedin") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M5.15 7.75H1.6V22h3.55V7.75ZM3.37 2A2.08 2.08 0 1 0 3.37 6.15 2.08 2.08 0 0 0 3.37 2ZM22.4 13.82c0-4.3-2.3-6.3-5.37-6.3a4.63 4.63 0 0 0-4.2 2.3V7.75H9.28V22h3.55v-7.06c0-1.86.35-3.67 2.66-3.67 2.28 0 2.3 2.13 2.3 3.79V22h3.56l1.05-8.18Z" />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M14.2 22v-8.7h2.92l.44-3.39H14.2V7.75c0-.98.27-1.65 1.68-1.65h1.8V3.07a24.2 24.2 0 0 0-2.62-.14c-2.6 0-4.37 1.58-4.37 4.49v2.5H7.75v3.38h2.94V22h3.51Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
        <rect height="17" rx="4.5" stroke="currentColor" strokeWidth="2" width="17" x="3.5" y="3.5" />
        <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.55" cy="6.65" fill="currentColor" r="1" />
      </svg>
    );
  }

  if (platform === "youtube") {
    return (
      <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" {...props}>
        <path d="M22.05 6.25a2.65 2.65 0 0 0-1.87-1.88C18.53 3.92 12 3.92 12 3.92s-6.53 0-8.18.45a2.65 2.65 0 0 0-1.87 1.88A27.5 27.5 0 0 0 1.5 12a27.5 27.5 0 0 0 .45 5.75 2.65 2.65 0 0 0 1.87 1.88c1.65.45 8.18.45 8.18.45s6.53 0 8.18-.45a2.65 2.65 0 0 0 1.87-1.88A27.5 27.5 0 0 0 22.5 12a27.5 27.5 0 0 0-.45-5.75ZM9.85 15.5v-7L15.5 12l-5.65 3.5Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 0 24 24" {...props}>
      <path d="M18.9 2h3.68l-8.04 9.19L24 22h-7.4l-5.8-7.58L4.17 22H.48l8.61-9.84L0 2h7.59l5.24 6.93L18.9 2Zm-1.29 18.1h2.04L6.48 3.8H4.29L17.6 20.1Z" />
    </svg>
  );
}

type ContactIconProps = SVGProps<SVGSVGElement> & {
  name: "phone" | "email" | "location";
};

export function ContactIcon({ name, ...props }: ContactIconProps) {
  if (name === "phone") {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
        <path d="M7.2 3.5 4.85 4.58c-1.08.5-1.6 1.75-1.18 2.87 2.18 5.82 6.78 10.42 12.6 12.6 1.12.42 2.37-.1 2.87-1.18l1.08-2.35-4.35-2.03-1.32 1.7a14.9 14.9 0 0 1-6.93-6.93l1.7-1.32L7.2 3.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" />
      </svg>
    );
  }

  if (name === "email") {
    return (
      <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
        <rect height="15" rx="2" stroke="currentColor" strokeWidth="1.75" width="19" x="2.5" y="4.5" />
        <path d="m4 6 8 6 8-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" {...props}>
      <path d="M19 9.5c0 5.25-7 11-7 11s-7-5.75-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.75" />
      <circle cx="12" cy="9.5" r="2.25" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export function WorldMapGraphic(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 320 150" {...props}>
      <defs>
        <pattern height="7" id="footer-map-dots" patternUnits="userSpaceOnUse" width="7">
          <circle cx="2" cy="2" fill="currentColor" r="1.35" />
        </pattern>
        <filter id="footer-map-glow" x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur result="blur" stdDeviation="2.2" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="url(#footer-map-dots)" filter="url(#footer-map-glow)">
        <path d="M13 36 30 17l35-9 27 9 23 16-9 14-22 3-9 13-14-2-8 13-15-7-8-15-17-7Z" />
        <path d="m76 71 20 7 14 18-5 13-7 9-4 23-11-7-8-19-5-18-10-11 16-15Z" />
        <path d="m125 34 24-18 35 1 13 10 29-10 45 8 35 17-11 10-30 2-13 9-23-5-13 10-18-3-11-15-19-3-12 10-14-6-17 4-10-10 10-11Z" />
        <path d="m152 61 25 2 18 15-3 24-13 29-14 8-8-21-13-17 4-22-8-10 16-8Z" />
        <path d="m257 99 21-11 23 7 8 15-18 11-27-2-10-10 3-10Z" />
        <path d="m306 67 8-4 5 6-6 6-7-8ZM118 25l8-8 8 4-3 8-13-4Z" />
      </g>
    </svg>
  );
}

import type { CountryFlagCode } from "@/config/global-trust";

type CountryFlagProps = {
  code: CountryFlagCode;
  name: string;
  className?: string;
};

function UsaFlag({ clipId }: { clipId: string }) {
  const stripes = Array.from({ length: 13 }, (_, index) => (
    <rect
      fill={index % 2 === 0 ? "#b22234" : "#ffffff"}
      height="3.077"
      key={index}
      width="40"
      y={index * 3.077}
    />
  ));

  return (
    <g clipPath={`url(#${clipId})`}>
      {stripes}
      <rect fill="#3c3b6e" height="21.54" width="18" />
      {[
        [3, 3], [8, 3], [13, 3], [5.5, 7], [10.5, 7], [15.5, 7],
        [3, 11], [8, 11], [13, 11], [5.5, 15], [10.5, 15], [15.5, 15],
        [3, 19], [8, 19], [13, 19],
      ].map(([cx, cy]) => (
        <circle cx={cx} cy={cy} fill="#ffffff" key={`${cx}-${cy}`} r="0.75" />
      ))}
    </g>
  );
}

function UkFlag({ clipId }: { clipId: string }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <rect fill="#012169" height="40" width="40" />
      <path d="M0 0 40 40M40 0 0 40" stroke="#ffffff" strokeWidth="8" />
      <path d="M0 0 40 40M40 0 0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M20 0v40M0 20h40" stroke="#ffffff" strokeWidth="12" />
      <path d="M20 0v40M0 20h40" stroke="#c8102e" strokeWidth="7" />
    </g>
  );
}

function CanadaFlag({ clipId }: { clipId: string }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <rect fill="#ffffff" height="40" width="40" />
      <rect fill="#d80621" height="40" width="10" />
      <rect fill="#d80621" height="40" width="10" x="30" />
      <path
        d="m20 7 2 5 3-1-1.5 4 3.5 1-4 4.5 1.25 3.5-3.25-.75V31h-2v-7.75l-3.25.75L17 20.5 13 16l3.5-1L15 11l3 1 2-5Z"
        fill="#d80621"
      />
    </g>
  );
}

function AustraliaFlag({ clipId }: { clipId: string }) {
  return (
    <g clipPath={`url(#${clipId})`}>
      <rect fill="#012169" height="40" width="40" />
      <g transform="scale(.5)">
        <path d="M0 0 40 40M40 0 0 40" stroke="#ffffff" strokeWidth="8" />
        <path d="M0 0 40 40M40 0 0 40" stroke="#c8102e" strokeWidth="3" />
        <path d="M20 0v40M0 20h40" stroke="#ffffff" strokeWidth="12" />
        <path d="M20 0v40M0 20h40" stroke="#c8102e" strokeWidth="7" />
      </g>
      <path d="m10 25 1.2 2.3 2.6.4-1.9 1.8.45 2.55L10 30.85l-2.35 1.2.45-2.55-1.9-1.8 2.6-.4L10 25Z" fill="#ffffff" />
      {[
        [29, 9], [33, 17], [26, 21], [33, 29], [24, 32],
      ].map(([cx, cy]) => (
        <circle cx={cx} cy={cy} fill="#ffffff" key={`${cx}-${cy}`} r="1.4" />
      ))}
    </g>
  );
}

export function CountryFlag({ className, code, name }: CountryFlagProps) {
  const clipId = `country-flag-${code}`;

  return (
    <svg
      aria-label={`${name} flag`}
      className={className}
      role="img"
      viewBox="0 0 40 40"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="20" cy="20" r="20" />
        </clipPath>
      </defs>
      {code === "usa" ? <UsaFlag clipId={clipId} /> : null}
      {code === "uk" ? <UkFlag clipId={clipId} /> : null}
      {code === "canada" ? <CanadaFlag clipId={clipId} /> : null}
      {code === "australia" ? <AustraliaFlag clipId={clipId} /> : null}
      <circle cx="20" cy="20" fill="none" r="19.5" stroke="rgba(5,9,12,.1)" />
    </svg>
  );
}

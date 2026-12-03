import type { HTMLAttributes, ReactNode } from "react";

type SectionHeadingProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  align?: "left" | "center";
  description?: ReactNode;
  eyebrow?: string;
  title: ReactNode;
};

export function SectionHeading({
  align = "left",
  className = "",
  description,
  eyebrow,
  title,
  ...props
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start";

  return (
    <div
      className={`flex max-w-3xl flex-col gap-4 ${alignment} ${className}`}
      {...props}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {description ? (
        <div className="text-lead max-w-2xl">{description}</div>
      ) : null}
    </div>
  );
}

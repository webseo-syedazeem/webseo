import type { HTMLAttributes } from "react";

type ContainerSize = "sm" | "md" | "lg" | "xl";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: ContainerSize;
};

const maxWidths: Record<ContainerSize, string> = {
  sm: "max-w-[var(--container-sm)]",
  md: "max-w-[var(--container-md)]",
  lg: "max-w-[var(--container-lg)]",
  xl: "max-w-[var(--container-xl)]",
};

export function Container({
  className = "",
  size = "lg",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-[var(--page-gutter)] ${maxWidths[size]} ${className}`}
      {...props}
    />
  );
}

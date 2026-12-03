import type { HTMLAttributes } from "react";

type SurfaceCardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "div" | "li";
};

export function SurfaceCard({
  as: Component = "article",
  className = "",
  ...props
}: SurfaceCardProps) {
  return <Component className={`surface-card ${className}`} {...props} />;
}

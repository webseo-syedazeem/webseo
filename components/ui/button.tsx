import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "outline" | "subtle";
type ButtonSize = "sm" | "md" | "lg";

type ButtonStyleOptions = {
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "button-primary",
  outline: "button-outline",
  subtle: "button-subtle",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "button-sm",
  md: "",
  lg: "button-lg",
};

export function buttonStyles({
  className = "",
  size = "md",
  variant = "primary",
}: ButtonStyleOptions = {}) {
  return ["button-base", variantClasses[variant], sizeClasses[size], className]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions;

export function Button({
  className,
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles({ className, size, variant })}
      type={type}
      {...props}
    />
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  ButtonStyleOptions & {
    children: ReactNode;
  };

export function ButtonLink({
  children,
  className,
  size,
  variant,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={buttonStyles({ className, size, variant })} {...props}>
      {children}
    </a>
  );
}

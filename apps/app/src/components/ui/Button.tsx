import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "md" | "sm";
  children: ReactNode;
}

/** One primary action per view. Secondary for the alternatives, quiet for inline actions. */
export function Button({ variant = "secondary", size = "md", type = "button", className = "", children, ...props }: ButtonProps) {
  return (
    <button type={type} data-variant={variant} data-size={size} className={`tz-button ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

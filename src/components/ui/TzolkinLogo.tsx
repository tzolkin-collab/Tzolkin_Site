import type { SVGProps } from "react";

export function TzolkinLogo({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 136 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      <circle
        cx="50.7"
        cy="50"
        r="44.8"
        stroke="currentColor"
        strokeWidth="7.4"
      />
      <circle cx="89.1" cy="50" r="44.7" fill="currentColor" />
    </svg>
  );
}

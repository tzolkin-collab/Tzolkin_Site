import { useId, type SVGProps } from "react";

/**
 * The mark: the ring in the colour of the text, the full disc in the blue and white gradient (--logo-a to --logo-b in globals.css). The app keeps the plain one from @tzolkin/ui;
 * same drawing, so change both if the shape ever changes. The film of the logo gets the same colours in tzolkin-home.css.
 */
export function TzolkinLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  const id = `tz-logo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 136 100" fill="none" aria-hidden="true" focusable="false" className={className} {...props}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="57" y1="19" x2="121" y2="81">
          <stop style={{ stopColor: "var(--logo-a)" }} />
          <stop offset="1" style={{ stopColor: "var(--logo-b)" }} />
        </linearGradient>
      </defs>
      <circle cx="50.7" cy="50" r="44.8" stroke="currentColor" strokeWidth="7.4" />
      <circle cx="89.1" cy="50" r="44.7" fill={`url(#${id})`} />
    </svg>
  );
}

/** The name beside the mark, with KIN in the brand's gradient (.tz-kin in globals.css). */
export function TzolkinName() {
  return <>TZOL<span className="tz-kin">KIN</span></>;
}

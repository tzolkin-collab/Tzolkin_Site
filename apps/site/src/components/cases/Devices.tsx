import Image from "next/image";
import type { ReactNode } from "react";

/** Device frames for real screens. Every size is relative to the frame's own width (cases.css), so they scale with the layout. */

export function Mac({ src, alt, address, sizes }: { src: string; alt: string; address: string; sizes: string }) {
  return (
    <div className="dv dv-mac">
      <div className="dv-lid">
        <div className="dv-mac-screen">
          <div className="dv-address" aria-hidden="true"><span>{address}</span></div>
          <div className="dv-shot"><Image src={src} alt={alt} fill sizes={sizes} /></div>
        </div>
      </div>
      <div className="dv-base" aria-hidden="true" />
    </div>
  );
}

export function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="dv dv-phone">
      <div className="dv-body">
        <div className="dv-phone-screen">
          <div className="dv-shot">{children}</div>
          <span className="dv-island" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export interface PhoneShot { src: string; alt: string; /** The color at the top of the screen, so the island never covers the page. */ bar: string; /** Shorter than the phone: show its full width and leave white below. */ whole?: boolean }

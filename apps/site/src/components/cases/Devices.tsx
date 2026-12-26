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

/** `bar` is the color at the top of the screen, so the island never covers the page. Without it the content fills the screen. */
export function Phone({ bar, children }: { bar?: string; children: ReactNode }) {
  return (
    <div className="dv dv-phone">
      <div className="dv-body">
        <div className="dv-phone-screen">
          {bar && <div className="dv-status" style={{ background: bar }} />}
          <div className="dv-shot">{children}</div>
          <span className="dv-island" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export interface PhoneShot { src: string; alt: string; bar: string; /** Shorter than the phone: show its full width and leave white below. */ whole?: boolean }

export function PhoneScreen({ shot, sizes, priority }: { shot: PhoneShot; sizes: string; priority?: boolean }) {
  return <Phone bar={shot.bar}><Image src={shot.src} alt={shot.alt} fill sizes={sizes} priority={priority} className={shot.whole ? "dv-whole" : undefined} /></Phone>;
}

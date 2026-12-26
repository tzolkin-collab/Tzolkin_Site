import Image from "next/image";
import "./brands.css";
import { BRANDS, type Brand } from "@/data/cases";
import type { Locale } from "@/i18n/home";

const label: Record<Locale, string> = { en: "Companies we have worked with", pt: "Quem já trabalhou com a gente" };

/** Same amount of ink for every logo, square or wide, without touching the edge of the circle. */
function inkSize(aspect: number) {
  let w = Math.sqrt(0.3 * aspect);
  if (w > 0.72) w = 0.72;
  if (w / aspect > 0.6) w = 0.6 * aspect;
  return { inlineSize: `${w * 100}%`, blockSize: `${(w / aspect) * 100}%` };
}

function Disc({ brand }: { brand: Brand }) {
  return (
    <span className="br-disc" data-white={brand.white}>
      <span style={inkSize(brand.aspect)}><Image src={brand.logo} alt="" fill unoptimized draggable={false} /></span>
    </span>
  );
}

/** `copy`: the second set, there only so the loop has no seam. Readers and the keyboard skip it. */
function BrandItem({ brand, locale, copy }: { brand: Brand; locale: Locale; copy: boolean }) {
  const body = (
    <>
      <Disc brand={brand} />
      <strong>{brand.name}</strong>
      <span>{brand.line[locale]}</span>
    </>
  );
  const common = { className: "br-item tz-focus-ring", "data-cta": `client-${brand.name}`, tabIndex: copy ? -1 : undefined };
  // The cases are in Portuguese only, so the English page opens the client's own site.
  if (brand.case && locale === "pt") return <a {...common} href={`/pt/cases#case-${brand.case}`}>{body}</a>;
  if (brand.href) return <a {...common} href={brand.href} target="_blank" rel="noreferrer">{body}</a>;
  return <div className="br-item">{body}</div>;
}

/** The home page's third example: the same logos in two rows that cross each other. Decorative, so `BrandNames` says it in words. */
export function BrandWall() {
  const half = Math.ceil(BRANDS.length / 2);
  return [BRANDS.slice(0, half), BRANDS.slice(half)].map((row, i) => (
    <div key={i} className="br-move" data-back={i === 1 || undefined}>
      {[false, true].map((copy) => (
        <ul key={String(copy)} data-copy={copy || undefined}>
          {row.map((b) => <li key={b.name}><Disc brand={b} /></li>)}
        </ul>
      ))}
    </div>
  ));
}

export function BrandNames({ locale }: { locale: Locale }) {
  return <p className="br-names">{label[locale]}: {BRANDS.map((b) => b.name).join(", ")}.</p>;
}

/** Every client's logo in a row that moves by itself. It stops under the mouse or the keyboard, and stays still for whoever asks for less motion. */
export function BrandRow({ locale }: { locale: Locale }) {
  return (
    <section className="br" aria-label={label[locale]}>
      <div className="br-move">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {BRANDS.map((b) => <li key={b.name}><BrandItem brand={b} locale={locale} copy={copy} /></li>)}
          </ul>
        ))}
      </div>
    </section>
  );
}

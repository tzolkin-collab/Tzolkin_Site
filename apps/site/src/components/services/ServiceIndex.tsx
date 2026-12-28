import { base, type Locale } from "@/i18n/home";
import { SERVICES, servicesCopy } from "@/i18n/services";
import "./services.css";

/** The five services as the client's own sentences. On the services page the rows jump down; elsewhere they open that page. */
export function ServiceIndex({ locale, here = false }: { locale: Locale; here?: boolean }) {
  const t = servicesCopy[locale];
  return (
    <ul className="sv-index">
      {SERVICES.map((id) => (
        <li key={id}>
          <a href={`${here ? "" : `${base[locale]}/services`}#${id}`} className="tz-focus-ring" data-cta={`service-${id}`}>
            <span className="sv-want">{t.items[id].want}</span>
            <span className="sv-name">
              {t.items[id].name}
              <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d={here ? "M7 2v10M3 8l4 4 4-4" : "M2 7h10M8 3l4 4-4 4"} stroke="currentColor" strokeWidth="1.2" /></svg>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

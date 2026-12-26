import Link from "next/link";
import { PageBar } from "@/components/layout/PageBar";
import { EMAIL_CONTACT, whatsappLink } from "@/data/contact";
import { faqCopy } from "@/i18n/faq";
import { base, type Locale } from "@/i18n/home";
import "@/app/pt/cases/cases.css";

/** Questions about delivery, plans and services. Native disclosures: they work without script and with find-in-page. */
export function FaqView({ locale }: { locale: Locale }) {
  const t = faqCopy[locale];
  const whatsapp = whatsappLink(t.more);
  return (
    <div className="cs cs-plans">
      <PageBar locale={locale} path="/faq" startHref={`${base[locale]}/start`} />
      <main>
        <div className="cs-faq cs-column">
          <h1>{t.title}</h1>
          {t.groups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`}>
              <h2 id={`${g.id}-title`}>{g.name}</h2>
              <div>
                {g.items.map((item, i) => (
                  <details key={item.q} open={i === 0}>
                    <summary>
                      {item.q}
                      <svg width="16" height="16" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="0.9" /></svg>
                    </summary>
                    <p>
                      {item.a}
                      {item.link && <> <Link className="cs-link tz-focus-ring" href={item.link.href} data-cta={`faq-${g.id}-${i}`}>{item.link.label}</Link></>}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <footer className="cs-foot">
        <p>{t.more}</p>
        <ul>
          {whatsapp && <li><a className="cs-link tz-focus-ring" href={whatsapp} target="_blank" rel="noreferrer" data-cta="faq-whatsapp">WhatsApp</a></li>}
          <li><a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`} data-cta="faq-mail">{EMAIL_CONTACT}</a></li>
        </ul>
      </footer>
    </div>
  );
}

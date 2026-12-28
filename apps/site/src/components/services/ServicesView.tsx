import Link from "next/link";
import type { ReactNode } from "react";
import { ReelPhone } from "@/components/cases/ReelPhone";
import { PageBar } from "@/components/layout/PageBar";
import { EMAIL_CONTACT } from "@/data/contact";
import { base, homeCopy, type Locale } from "@/i18n/home";
import { servicesCopy, type ServiceId } from "@/i18n/services";
import "@/app/pt/cases/cases.css";
import { CloneOnboarding } from "./CloneOnboarding";
import { ServiceIndex } from "./ServiceIndex";
import { Wave } from "./Wave";

/** Seconds of the recording that stay in the edit (public/services/edicao-quadros.webp has 11 frames, one per second). */
const FRAMES = 11;
const KEPT = [0, 2, 4, 7, 9];

export function ServicesView({ locale }: { locale: Locale }) {
  const t = servicesCopy[locale];
  const nav = homeCopy[locale].nav;
  const start = `${base[locale]}/start`;
  const ask = (id: ServiceId) => <Link href={`${start}?service=${id}`} className="cs-btn" data-cta={`service-ask-${id}`}>{t.ask}</Link>;
  const facts = (id: ServiceId) => (
    <dl className="sv-facts">
      {(["send", "make", "get"] as const).map((k) => <div key={k}><dt>{t.labels[k]}</dt><dd>{t.items[id][k]}</dd></div>)}
    </dl>
  );
  const head = (id: ServiceId): ReactNode => (
    <>
      <p className="sv-service">{t.items[id].name}</p>
      <h2 id={`${id}-title`}>{t.items[id].title}</h2>
      <p className="sv-body">{t.items[id].body}</p>
    </>
  );
  const reel = (id: string, label: string) => <ReelPhone src={`/cases/criativo-${id}.mp4`} poster={`/cases/criativo-${id}.webp`} label={label} play={t.play} pause={t.pause} />;
  const frame = (i: number) => ({ backgroundPosition: `${(i / (FRAMES - 1)) * 100}% 0` });

  return (
    <div className="cs cs-plans sv">
      <PageBar locale={locale} path="/services" startHref={start} />
      <main>
        <div className="cs-column sv-open">
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <ServiceIndex locale={locale} here />
        </div>

        <div id="clone" className="sv-band" role="region" aria-labelledby="clone-title">
          <div className="cs-column">
            <div className="sv-head">{head("clone")}</div>
            <CloneOnboarding locale={locale} />
            <div className="sv-foot">{facts("clone")}{ask("clone")}<p className="sv-price">{t.clonePrice}</p></div>
          </div>
        </div>

        <div id="voice" className="cs-column sv-split" role="region" aria-labelledby="voice-title">
          <div>{head("voice")}{facts("voice")}{ask("voice")}</div>
          <ul className="sv-tracks">
            {t.voiceTracks.map((v, i) => (
              <li key={v.name}><p>{v.name}<span>{v.time}</span></p><Wave bars={[72, 96, 54][i]} seed={i * 1.3 + 0.8} /></li>
            ))}
          </ul>
        </div>

        <div id="ai" className="cs-column sv-stack" role="region" aria-labelledby="ai-title">
          <div className="sv-wide"><div>{head("ai")}</div><div>{facts("ai")}{ask("ai")}</div></div>
          <div className="sv-phones">
            {reel("predio", t.items.ai.name)}
            {reel("creme-dental", t.items.ai.name)}
            {reel("corretora", t.items.ai.name)}
          </div>
        </div>

        <div id="motion" className="cs-column sv-split sv-flip" role="region" aria-labelledby="motion-title">
          <div>{head("motion")}{facts("motion")}{ask("motion")}</div>
          <div className="sv-pair">
            {reel(locale === "pt" ? "lota-sabado" : "marca", t.items.motion.name)}
            {reel("bateria", t.items.motion.name)}
          </div>
        </div>

        <div id="edit" className="cs-column sv-stack" role="region" aria-labelledby="edit-title">
          <div className="sv-head">{head("edit")}</div>
          <div className="sv-line" role="img" aria-label={t.timeline.alt}>
            <p>{t.timeline.raw}</p>
            <div className="sv-clips">{Array.from({ length: FRAMES }, (_, i) => <i key={i} style={frame(i)} data-out={!KEPT.includes(i) || undefined} />)}</div>
            <p>{t.timeline.cut}</p>
            <div className="sv-cut">
              <div className="sv-clips">{KEPT.map((i) => <i key={i} style={frame(i)} />)}</div>
              <div className="sv-caps" title={t.timeline.captions}>{t.timeline.captionWords.map((w) => <b key={w}>{w}</b>)}</div>
              <div className="sv-sound"><Wave bars={110} seed={2.2} /></div>
            </div>
          </div>
          <div className="sv-beside">{facts("edit")}{ask("edit")}</div>
        </div>

        <div className="cs-column sv-end">
          <h2>{t.end.title}</h2>
          <div>
            <p className="sv-body">{t.end.body}</p>
            <Link href={start} className="cs-btn" data-cta="services-start">{nav.cta}</Link>
            <Link href={`${base[locale]}/plans`} className="cs-link tz-focus-ring" data-cta="services-plans">{t.end.plans}</Link>
          </div>
        </div>
      </main>
      <footer className="cs-foot">
        <p>{homeCopy[locale].footer.talk}</p>
        <ul>
          {locale === "pt" && <li><Link className="cs-link tz-focus-ring" href="/pt/cases">Cases</Link></li>}
          <li><Link className="cs-link tz-focus-ring" href={`${base[locale]}/faq`}>{nav.faq}</Link></li>
          <li><a className="cs-link tz-focus-ring" href={`mailto:${EMAIL_CONTACT}`} data-cta="services-mail">{EMAIL_CONTACT}</a></li>
        </ul>
      </footer>
    </div>
  );
}

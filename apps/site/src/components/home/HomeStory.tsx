"use client";

import "./story.css";
import { usePlayInView } from "@/components/cases/usePlayInView";
import { ServiceIndex } from "@/components/services/ServiceIndex";
import { base, homeCopy, type Locale } from "@/i18n/home";
import { servicesCopy } from "@/i18n/services";

function Piece({ id, name, who, play, pause }: { id: string; name: string; who: string; play: string; pause: string }) {
  const { video, playing, toggle, onPlay, onPause } = usePlayInView();
  return (
    <li>
      <button type="button" className="st-video tz-focus-ring" aria-label={`${playing ? pause : play}: ${name}`} onClick={toggle}>
        <video ref={video} src={`/cases/criativo-${id}.mp4`} poster={`/cases/criativo-${id}.webp`} muted loop playsInline preload="none" onPlay={onPlay} onPause={onPause} />
        {!playing && <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#fff" /><path d="M19 15.5v17l14-8.5z" fill="#111" /></svg>}
      </button>
      <h3>{name}</h3>
      <p>{who}</p>
    </li>
  );
}

/** Between the manifesto and the form: the five services, some of our videos, what stops being the client's work, and the three steps. */
export function HomeStory({ locale }: { locale: Locale }) {
  const { pieces, relief, steps } = homeCopy[locale];
  return (
    <div className="st">
      <section id="services" aria-labelledby="services-title">
        <h2 id="services-title">{servicesCopy[locale].homeTitle}</h2>
        <ServiceIndex locale={locale} />
        <a href={`${base[locale]}/services`} className="st-link tz-focus-ring" data-cta="services-all">{servicesCopy[locale].homeLink}</a>
      </section>

      <section id="pieces" aria-labelledby="pieces-title">
        <div className="st-head">
          <h2 id="pieces-title">{pieces.title}</h2>
          <p>{pieces.lead}</p>
        </div>
        <ul className="st-pieces">
          {pieces.items.map((p) => <Piece key={p.id} {...p} play={pieces.play} pause={pieces.pause} />)}
        </ul>
        {/* The cases page exists in Portuguese only. */}
        {locale === "pt" && <a href="/pt/cases#marketing" className="st-link tz-focus-ring" data-cta="pieces-all">{pieces.all}</a>}
      </section>

      <section className="st-relief" aria-labelledby="relief-title">
        <h2 id="relief-title">{relief.title}</h2>
        <ul>
          {relief.items.map((r) => (
            <li key={r.before}>
              <h3>{r.before}</h3>
              <p>{r.now}</p>
              {r.link && <a href={`${base[locale]}/services#${r.link.service}`} className="st-more tz-focus-ring" data-cta={`relief-${r.link.service}`}>{r.link.label}</a>}
            </li>
          ))}
        </ul>
      </section>

      <section id="how" aria-labelledby="how-title">
        <h2 id="how-title">{steps.title}</h2>
        <ol className="st-steps">
          {steps.items.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <a href={`${base[locale]}/faq`} className="st-link tz-focus-ring" data-cta="steps-faq">{steps.faq}</a>
      </section>
    </div>
  );
}

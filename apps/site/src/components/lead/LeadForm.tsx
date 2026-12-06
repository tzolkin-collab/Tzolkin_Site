"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { base, type Locale } from "@/i18n/home";
import { startCopy } from "@/i18n/start";
import { CONTACT, leadMailto, parseLead, PLATFORMS, SPEND_BY_LOCALE, TRACKS, type Lead, type TrackId } from "@/lib/lead";
import { track } from "@/lib/track";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL;
const STEPS = ["offer", "spend", "platforms", "brand", "contact"] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type State = { kind: "form" } | { kind: "sending" } | { kind: "sent" } | { kind: "mail"; href: string };

function Radio({ on }: { on: boolean }) {
  return (
    <span className="tz-step-radio" data-on={on || undefined} aria-hidden="true">
      <span />
    </span>
  );
}

/** One question per screen. Choices advance on their own; typed answers wait for Continue. */
export function LeadForm({ initialTrack, locale = "en" }: { initialTrack: TrackId; locale?: Locale }) {
  const t = startCopy[locale];
  const [step, setStep] = useState(0);
  const [trackId, setTrackId] = useState<TrackId>(initialTrack);
  const [spend, setSpend] = useState("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [brand, setBrand] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [fax, setFax] = useState("");
  const [error, setError] = useState<keyof Lead | null>(null);
  const [state, setState] = useState<State>({ kind: "form" });
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => track("lead_form_view", { track: initialTrack, locale }), [initialTrack, locale]);

  // After moving between steps, put focus where the next answer goes.
  useEffect(() => {
    if (!moved.current) return;
    const field = document.querySelector<HTMLElement>("[data-step-focus]");
    (field ?? heading.current)?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setError(null);
    setStep(to);
    if (to > step) track(to === 1 ? "lead_form_start" : "lead_step", { step: STEPS[to], track: trackId, locale });
  };

  const check = (): keyof Lead | null => {
    const name = STEPS[step];
    if (name === "spend" && !spend) return "spend";
    if (name === "platforms" && platforms.length === 0) return "platforms";
    if (name === "brand" && brand.trim().length < 2) return "brand";
    if (name === "contact" && !EMAIL.test(email.trim())) return "email";
    return null;
  };

  async function send() {
    const raw = { track: trackId, region: locale === "pt" ? "BR" : "US", email, brand, website, spend, platforms, note, company_fax: fax };
    const parsed = parseLead(raw);
    if ("field" in parsed) return setError(parsed.field);
    setState({ kind: "sending" });
    const props = { track: trackId, locale, spend: parsed.lead.spend, platforms: parsed.lead.platforms.join("|") };
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(raw) });
      if (res.ok) {
        track("lead_submit", props);
        return setState({ kind: "sent" });
      }
      if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { field?: keyof Lead };
        setError(body.field ?? "email");
        return setState({ kind: "form" });
      }
      throw new Error(String(res.status));
    } catch {
      // The lead could not be stored: hand the same answers to the visitor's e-mail app instead of losing them.
      const href = leadMailto(parsed.lead);
      track("lead_submit_fallback", props);
      setState({ kind: "mail", href });
      window.location.href = href;
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const bad = check();
    if (bad) return setError(bad);
    if (step < STEPS.length - 1) go(step + 1);
    else void send();
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="tz-step-panel">
        <h1 className="tz-step-title">{t.sent.title}</h1>
        <p className="tz-step-hint">{t.sent.body(TRACKS[trackId])}</p>
        <h2 className="tz-step-label mt-10">{t.sent.nextTitle}</h2>
        <ol className="mt-2">
          {t.sent.next.map(([title, body]) => (
            <li key={title} className="tz-step-row" data-static="">
              <span>
                <span className="tz-step-row-title">{title}</span>
                <span className="tz-step-row-sub">{body}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="tz-step-actions">
          <a href={base[locale] || "/"} className="tz-step-back">
            {t.sent.home}
          </a>
          {BOOKING_URL && (
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="tz-step-next" onClick={() => track("booking_click", { track: trackId, locale })}>
              {t.sent.booking}
            </a>
          )}
        </div>
      </div>
    );
  }

  if (state.kind === "mail") {
    return (
      <div role="status" className="tz-step-panel">
        <h1 className="tz-step-title">{t.mail.title}</h1>
        <p className="tz-step-hint">{t.mail.body(CONTACT)}</p>
        <div className="tz-step-actions">
          <button type="button" className="tz-step-back" onClick={() => setState({ kind: "form" })}>
            {t.mail.back}
          </button>
          <a href={state.href} className="tz-step-next">
            {t.mail.again}
          </a>
        </div>
      </div>
    );
  }

  const name = STEPS[step];
  const copy = t.steps[name];
  const last = step === STEPS.length - 1;
  const sending = state.kind === "sending";
  const optional = <span className="tz-step-optional"> · {t.optional}</span>;
  let body: ReactNode;

  if (name === "offer") {
    body = (
      <ul role="radiogroup" aria-labelledby="step-title">
        {(Object.keys(TRACKS) as TrackId[]).map((id, i) => (
          <li key={id}>
            <button type="button" role="radio" aria-checked={trackId === id} className="tz-step-row" data-step-focus={i === 0 ? "" : undefined} onClick={() => { setTrackId(id); go(1); }}>
              <Radio on={trackId === id} />
              <span>
                <span className="tz-step-row-title">{TRACKS[id]}</span>
                <span className="tz-step-row-sub">{t.steps.offer.option[id]}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    );
  } else if (name === "spend") {
    body = (
      <ul role="radiogroup" aria-labelledby="step-title">
        {SPEND_BY_LOCALE[locale].map((s, i) => (
          <li key={s}>
            <button type="button" role="radio" aria-checked={spend === s} className="tz-step-row" data-step-focus={i === 0 ? "" : undefined} onClick={() => { setSpend(s); go(2); }}>
              <Radio on={spend === s} />
              <span className="tz-step-row-title tz-tabular">{s}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  } else if (name === "platforms") {
    body = (
      <div role="group" aria-labelledby="step-title" className="flex flex-wrap gap-2.5">
        {PLATFORMS.map((p, i) => {
          const on = platforms.includes(p);
          return (
            <button key={p} type="button" aria-pressed={on} className="tz-step-pill" data-step-focus={i === 0 ? "" : undefined} onClick={() => { setError(null); setPlatforms((list) => (on ? list.filter((x) => x !== p) : [...list, p])); }}>
              {t.steps.platforms.label[p]}
            </button>
          );
        })}
      </div>
    );
  } else if (name === "brand") {
    body = (
      <div className="flex flex-col gap-6">
        <label className="block">
          <span className="tz-step-label">{t.steps.brand.brand}</span>
          <input data-step-focus="" value={brand} onChange={(e) => setBrand(e.target.value)} type="text" autoComplete="organization" className="tz-step-field" aria-invalid={error === "brand" || undefined} />
        </label>
        <label className="block">
          <span className="tz-step-label">
            {t.steps.brand.website}
            {optional}
          </span>
          <input value={website} onChange={(e) => setWebsite(e.target.value)} type="text" inputMode="url" autoComplete="url" placeholder={t.steps.brand.websitePlaceholder} className="tz-step-field" />
        </label>
      </div>
    );
  } else {
    body = (
      <div className="flex flex-col gap-6">
        <label className="block">
          <span className="tz-step-label">{t.steps.contact.email}</span>
          <input data-step-focus="" value={email} onChange={(e) => setEmail(e.target.value)} type="email" inputMode="email" autoComplete="email" className="tz-step-field" aria-invalid={error === "email" || undefined} />
        </label>
        <label className="block">
          <span className="tz-step-label">
            {t.steps.contact.note}
            {optional}
          </span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder={t.steps.contact.notePlaceholder} className="tz-step-field tz-step-area" />
        </label>
        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Fax
            <input value={fax} onChange={(e) => setFax(e.target.value)} type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="tz-step-progress" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={step + 1} aria-valuetext={t.progress(step + 1, STEPS.length)}>
        <span className="tz-step-count tz-tabular">{t.progress(step + 1, STEPS.length)}</span>
        <span className="tz-step-bar">
          <span style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
        </span>
      </div>

      <div key={step} className="tz-step-panel">
        <h1 id="step-title" ref={heading} tabIndex={-1} className="tz-step-title">
          {copy.title}
        </h1>
        <p className="tz-step-hint">{copy.hint}</p>
        <div className="mt-8">{body}</div>
        {error && t.wrong[error] && (
          <p role="alert" className="tz-step-error">
            {t.wrong[error]}
          </p>
        )}
      </div>

      <div className="tz-step-actions">
        {step > 0 ? (
          <button type="button" className="tz-step-back" onClick={() => go(step - 1)}>
            {t.previous}
          </button>
        ) : (
          <span />
        )}
        <button type="submit" className="tz-step-next" disabled={sending}>
          {last ? (sending ? t.sending : t.send) : t.next}
        </button>
      </div>
      {last && <p className="tz-step-privacy">{t.privacy}</p>}
    </form>
  );
}

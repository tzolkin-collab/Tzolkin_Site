"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CONTACT, leadMailto, parseLead, PLATFORMS, SPEND_BY_LOCALE, TRACKS, type Lead, type TrackId } from "@/lib/lead";
import { track } from "@/lib/track";
import { base, type Locale } from "@/i18n/home";
import { startCopy } from "@/i18n/start";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL;
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "mail"; href: string } | { kind: "failed" };

/** The request form: five answers, one button. Falls back to e-mail when the lead cannot be stored. */
export function LeadForm({ initialTrack, locale = "en" }: { initialTrack: TrackId; locale?: Locale }) {
  const t = startCopy[locale];
  const f = t.form;
  const [trackId, setTrackId] = useState<TrackId>(initialTrack);
  const [spend, setSpend] = useState<string>("");
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [error, setError] = useState<keyof Lead | null>(null);
  const [state, setState] = useState<State>({ kind: "idle" });
  const started = useRef(false);

  useEffect(() => track("lead_form_view", { track: initialTrack }), [initialTrack]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("lead_form_start", { track: trackId });
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = { track: trackId, region: locale === "pt" ? "BR" : "US", email: fd.get("email"), brand: fd.get("brand"), website: fd.get("website"), spend, platforms, note: fd.get("note"), company_fax: fd.get("company_fax") };
    const parsed = parseLead(raw);
    if ("field" in parsed) {
      setError(parsed.field);
      document.getElementById(`lead-${parsed.field}`)?.focus();
      return;
    }
    setError(null);
    setState({ kind: "sending" });
    const props = { track: trackId, locale, spend: parsed.lead.spend, platforms: parsed.lead.platforms.join("|") };
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(raw) });
      if (res.ok) {
        track("lead_submit", props);
        setState({ kind: "sent" });
        return;
      }
      if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { field?: keyof Lead };
        setError(body.field ?? "email");
        setState({ kind: "idle" });
        return;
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

  if (state.kind === "sent") {
    return (
      <div role="status">
        <h2 className="tz-h2 uppercase">{t.sent.title}</h2>
        <p className="mt-4 max-w-[46ch] text-[length:var(--text-body-lg)] text-[var(--ink-muted)]">
          {t.sent.body(TRACKS[trackId])}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {BOOKING_URL && (
            <ButtonLink href={BOOKING_URL} target="_blank" rel="noreferrer" onClick={() => track("booking_click", { track: trackId })}>
              {t.sent.booking}
            </ButtonLink>
          )}
          <ButtonLink href={base[locale] || "/"} variant="ghost">
            {t.sent.home}
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (state.kind === "mail") {
    return (
      <div role="status">
        <h2 className="tz-h2 uppercase">{t.mail.title}</h2>
        <p className="mt-4 max-w-[46ch] text-[length:var(--text-body-lg)] text-[var(--ink-muted)]">
          {t.mail.body(CONTACT)}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={state.href}>{t.mail.again}</ButtonLink>
          <Button variant="ghost" onClick={() => setState({ kind: "idle" })}>
            {t.mail.back}
          </Button>
        </div>
      </div>
    );
  }

  const sending = state.kind === "sending";
  const msg = error ? f.wrong[error] : null;

  return (
    <form onSubmit={onSubmit} onFocusCapture={onStart} noValidate className="flex flex-col gap-8">
      <fieldset>
        <legend className="tz-label">{f.want}</legend>
        <div className="mt-3 grid grid-cols-2 gap-2" id="lead-track">
          {(Object.keys(TRACKS) as TrackId[]).map((id) => (
            <label key={id} className="tz-option">
              <input type="radio" name="track" value={id} checked={trackId === id} onChange={() => setTrackId(id)} className="sr-only" />
              <span>{TRACKS[id]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="tz-label">{f.email}</span>
          <input id="lead-email" name="email" type="email" autoComplete="email" inputMode="email" required className="tz-field mt-3" aria-invalid={error === "email" || undefined} />
        </label>
        <label className="block">
          <span className="tz-label">{f.brand}</span>
          <input id="lead-brand" name="brand" type="text" autoComplete="organization" required className="tz-field mt-3" aria-invalid={error === "brand" || undefined} />
        </label>
      </div>

      <label className="block">
        <span className="tz-label">
          {f.website} <span className="normal-case tracking-normal text-[var(--ink-subtle)]">· {f.optional}</span>
        </span>
        <input id="lead-website" name="website" type="text" inputMode="url" autoComplete="url" placeholder={f.websitePlaceholder} className="tz-field mt-3" />
      </label>

      <fieldset>
        <legend className="tz-label">{f.spend}</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" id="lead-spend" tabIndex={-1}>
          {SPEND_BY_LOCALE[locale].map((s) => (
            <label key={s} className="tz-option">
              <input type="radio" name="spend" value={s} checked={spend === s} onChange={() => setSpend(s)} className="sr-only" />
              <span className="tz-tabular">{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="tz-label">{f.platforms}</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" id="lead-platforms" tabIndex={-1}>
          {PLATFORMS.map((p) => (
            <label key={p} className="tz-option">
              <input
                type="checkbox"
                name="platforms"
                value={p}
                checked={platforms.includes(p)}
                onChange={(e) => setPlatforms((list) => (e.target.checked ? [...list, p] : list.filter((x) => x !== p)))}
                className="sr-only"
              />
              <span>{f.platformLabel[p]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="tz-label">
          {f.note} <span className="normal-case tracking-normal text-[var(--ink-subtle)]">· {f.optional}</span>
        </span>
        <textarea id="lead-note" name="note" rows={3} placeholder={f.notePlaceholder} className="tz-field mt-3 h-auto resize-y py-3" />
      </label>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Fax
          <input name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        {msg && (
          <p role="alert" className="mb-4 text-[length:var(--text-body)] text-[var(--ink)]">
            {msg}
          </p>
        )}
        <Button type="submit" disabled={sending} className="w-full sm:w-auto">
          {sending ? f.sending : f.request(TRACKS[trackId])}
        </Button>
        <p className="mt-4 max-w-[52ch] text-[length:var(--text-mono-sm)] text-[var(--ink-subtle)]">
          {f.privacy}
        </p>
      </div>
    </form>
  );
}

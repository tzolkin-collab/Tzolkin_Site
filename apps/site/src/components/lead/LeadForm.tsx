"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { base, type Locale } from "@/i18n/home";
import { startCopy, type StartCopy } from "@/i18n/start";
import { CREATOR_PLANS, PLAN_NAME, PLANS, type PlanChoice, type Region } from "@/lib/plans";
import type { StoreCheck } from "@/lib/store";
import { CONTACT, EMAIL, FLOW, leadMailto, parseLead, SAMPLES, OPEN_SEGMENTS, type Answers, type Question, type Sample, type Segment } from "@/lib/lead";
import { TECH_INFO } from "@/data/contact";
import { readCountry, readSource, track } from "@/lib/track";
import { StoreAddress, StoreQuestion, type StoreState } from "./StoreQuestion";

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL;
/** Steps around the questions of each kind of business: the kind itself, the name, the free sample, the contact. */
const FIXED = 4;
/** The plans a kind of business can have. The form never asks for one: it only keeps the plan of the button the visitor came from. */
const planChoices = (segment: Segment | null): readonly PlanChoice[] => (segment === "youtube" ? [...CREATOR_PLANS, "unsure"] : [...PLANS, "enterprise", "unsure"]);
/** Asked right after "I already have a store". It is not an answer of its own: the address is the lead's link. */
const STORE_URL: Question = { id: "storeUrl", pick: "url", options: [] };
/** The questions of a kind of business, with the address step in place when the visitor has a store. */
function flow(segment: Segment | null, answers: Answers): readonly Question[] {
  if (!segment) return [];
  const list: readonly Question[] = FLOW[segment];
  return answers.store?.[0] === "yes" ? list.flatMap((q) => (q.id === "store" ? [q, STORE_URL] : [q])) : list;
}
const total = (segment: Segment | null, answers: Answers) => (segment ? flow(segment, answers).length : 2) + FIXED;
/** Progress survives a reload in this tab. Nothing leaves the browser until the request is sent. */
const STORE = "tz-start-v8";
/** Mistyped e-mail domains worth a second look. */
const DOMAIN_FIX: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gmail.con": "gmail.com", "gmail.co": "gmail.com", "gmail.com.br": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "yahoo.com.b": "yahoo.com.br", "icloud.con": "icloud.com", "iclod.com": "icloud.com",
};

function fixEmail(value: string): string | null {
  const [name, domain] = value.trim().toLowerCase().split("@");
  const better = domain ? DOMAIN_FIX[domain] : undefined;
  return name && better ? `${name}@${better}` : null;
}

type State = { kind: "form" } | { kind: "sending" } | { kind: "sent" } | { kind: "mail"; href: string };

function Radio({ on }: { on: boolean }) {
  return (
    <span className="tz-step-radio" data-on={on || undefined} aria-hidden="true">
      <span />
    </span>
  );
}

/** The square mark of a question that takes more than one answer. */
function Tick({ on }: { on: boolean }) {
  return (
    <span className="tz-step-radio tz-step-tick" data-on={on || undefined} aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
        <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/**
 * One question per screen. The first answer (the kind of business) decides the next two.
 * Choices advance on their own; typed answers and multiple choices wait for Continue.
 */
export function LeadForm({ initialSegment = null, initialPlan = null, initialNote = "", locale = "en" }: { initialSegment?: Segment | null; initialPlan?: PlanChoice | null; initialNote?: string; locale?: Locale }) {
  const t = startCopy[locale];
  const region: Region = locale === "pt" ? "BR" : "US";
  const [segment, setSegment] = useState<Segment | null>(initialSegment);
  // Arriving from a link that already says the kind of business skips the first question.
  const [step, setStep] = useState(initialSegment ? 1 : 0);
  const [answers, setAnswers] = useState<Answers>({});
  const [plan, setPlan] = useState<PlanChoice | null>(initialPlan);
  const [brand, setBrand] = useState("");
  const [website, setWebsite] = useState("");
  const [sample, setSample] = useState<Sample | null>(null);
  const [sampleAbout, setSampleAbout] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState(initialNote);
  const [fax, setFax] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<State>({ kind: "form" });
  const [store, setStore] = useState<StoreState>({ status: "idle" });
  /** The name in the brand field came from the store, not from the visitor. */
  const [foundBrand, setFoundBrand] = useState(false);
  // The furthest step seen, so the summary only offers jumps to questions already shown.
  const [reached, setReached] = useState(initialSegment ? 1 : 0);
  const [ready, setReady] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Pick up where this tab left off, unless the link asks for another kind of business.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null") as { segment?: Segment; step?: number; reached?: number; answers?: Answers; brand?: string; website?: string; sample?: Sample; sampleAbout?: string; email?: string; phone?: string; note?: string } | null;
      if (saved?.segment && OPEN_SEGMENTS.includes(saved.segment) && (!initialSegment || initialSegment === saved.segment)) {
        setSegment(saved.segment);
        setAnswers(saved.answers ?? {});
        setBrand(saved.brand ?? "");
        setWebsite(saved.website ?? "");
        if (saved.sample && SAMPLES.includes(saved.sample)) setSample(saved.sample);
        setSampleAbout(saved.sampleAbout ?? "");
        setEmail(saved.email ?? "");
        setPhone(saved.phone ?? "");
        setNote(initialNote || saved.note || "");
        const end = total(saved.segment, saved.answers ?? {}) - 1;
        setStep(Math.min(saved.step ?? 0, end));
        setReached(Math.min(saved.reached ?? 0, end));
      }
    } catch {
      // Unreadable or blocked storage: start from the first question.
    }
    setReady(true);
  }, [initialSegment, initialNote]);

  useEffect(() => {
    if (!ready) return;
    try {
      if (state.kind === "sent") sessionStorage.removeItem(STORE);
      else if (segment) sessionStorage.setItem(STORE, JSON.stringify({ segment, step, reached, answers, brand, website, sample, sampleAbout, email, phone, note }));
    } catch {
      // Storage is a convenience; the form works without it.
    }
  }, [ready, state.kind, segment, step, reached, answers, brand, website, sample, sampleAbout, email, phone, note]);

  // Number keys choose an answer, the way the rows are numbered top to bottom.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || !/^[1-9]$/.test(e.key)) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) return;
      document.querySelectorAll<HTMLElement>("[data-choice]")[Number(e.key) - 1]?.click();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => track("lead_form_view", { segment: initialSegment ?? undefined, locale }), [initialSegment, locale]);

  // After moving between steps, put focus where the next answer goes.
  useEffect(() => {
    if (!moved.current) return;
    const field = document.querySelector<HTMLElement>("[data-step-focus]");
    (field ?? heading.current)?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step]);

  const questions = flow(segment, answers);
  const TOTAL = total(segment, answers);
  const brandStep = TOTAL - 3;
  /** Asked once we know whose business it is and where to look: the sample is made from that. */
  const sampleStep = TOTAL - 2;
  const sampleSegment: Segment = segment ?? "online";
  const question = step >= 1 && step <= questions.length ? questions[step - 1] : undefined;
  const hasStore = answers.store?.[0] === "yes";

  async function analyze() {
    setStore({ status: "loading" });
    try {
      // The answer often arrives before the light has landed: hold it until the screen is built.
      const [res] = await Promise.all([
        fetch("/api/store-check", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url: website }) }),
        new Promise((done) => setTimeout(done, 1900)),
      ]);
      if (!res.ok) throw new Error(String(res.status));
      const found = (await res.json()) as StoreCheck;
      setStore({ status: "done", check: found });
      // The store says whose it is: the name step then only asks to confirm it.
      if (found.name && !brand.trim()) {
        setBrand(found.name);
        setFoundBrand(true);
      }
      track("store_check", { locale });
    } catch {
      setStore({ status: "error" });
    }
  }
  const stepName = step === 0 ? "segment" : (question?.id ?? (step === brandStep ? "brand" : step === sampleStep ? "sample" : "contact"));

  const go = (to: number, seg: Segment | null = segment) => {
    moved.current = true;
    setError(null);
    setStep(to);
    setReached((r) => Math.max(r, to));
    if (to > step) track(step === 0 ? "lead_form_start" : "lead_step", { step: to + 1, segment: seg ?? undefined, locale });
  };

  const choose = (seg: Segment) => {
    if (seg !== segment) setAnswers({});
    if (plan && !planChoices(seg).includes(plan)) setPlan(null);
    setSegment(seg);
    go(1, seg);
  };

  const check = (): string | null => {
    if (step === 0) return segment ? null : "segment";
    if (question) return question.pick === "url" || (answers[question.id]?.length ?? 0) > 0 ? null : question.id;
    if (step === brandStep) return brand.trim().length < 2 ? "brand" : null;
    if (step === sampleStep) return sample ? null : "sample";
    return EMAIL.test(email.trim()) ? null : "email";
  };

  async function send() {
    const raw = { segment, region, answers, plan: plan ?? "unsure", brand, website, sample, sampleAbout, email, phone, source: readSource(), country: readCountry(), note, company_fax: fax };
    const parsed = parseLead(raw);
    if ("field" in parsed) return setError(parsed.field);
    setState({ kind: "sending" });
    // Ids only: nothing here identifies the person.
    const props = { segment: parsed.lead.segment, plan: parsed.lead.plan, sample: parsed.lead.sample, locale, ...Object.fromEntries(Object.entries(parsed.lead.answers).map(([q, a]) => [q, a.join("|")])) };
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(raw) });
      if (res.ok) {
        track("lead_submit", props);
        return setState({ kind: "sent" });
      }
      if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { field?: string };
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
    if (step < TOTAL - 1) go(step + 1);
    else void send();
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="tz-step-panel tz-co-solo">
        <h1 className="tz-step-title">{t.sent.title}</h1>
        <p className="tz-step-hint">
          {t.sent.body}
          {sample && sample !== "none" && ` ${t.sent.sample}`}
        </p>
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
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="tz-step-next" onClick={() => track("booking_click", { segment: segment ?? undefined, locale })}>
              {t.sent.booking}
            </a>
          )}
        </div>
      </div>
    );
  }

  if (state.kind === "mail") {
    return (
      <div role="status" className="tz-step-panel tz-co-solo">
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

  const better = fixEmail(email);
  const last = step === TOTAL - 1;
  const sending = state.kind === "sending";
  // A single choice moves on by itself: Continue only shows when the visitor comes back to an answered one.
  const single = step === 0 || question?.pick === "one" || question?.pick === "store";
  const showNext = !single || (step === 0 ? segment !== null : (answers[question?.id ?? ""]?.length ?? 0) > 0);
  const optional = <span className="tz-step-optional"> · {t.optional}</span>;
  let title: string;
  let hint: string;
  let body: ReactNode;

  if (step === 0) {
    ({ title, hint } = t.segment);
    body = (
      <>
      <ul role="radiogroup" aria-labelledby="step-title" className="tz-step-list">
        {OPEN_SEGMENTS.map((id, i) => (
          <li key={id}>
            <button type="button" role="radio" aria-checked={segment === id} className="tz-step-row" data-choice="" data-step-focus={i === 0 ? "" : undefined} onClick={() => choose(id)}>
              <Radio on={segment === id} />
              <span className="min-w-0 flex-1">
                <span className="tz-step-row-title">{t.segment.option[id].title}</span>
                <span className="tz-step-row-sub">{t.segment.option[id].sub}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {/* Not an answer: systems are explained and sold on their own site. */}
      <a href={TECH_INFO} className="tz-step-aside" data-cta="start-system">
        {t.segment.system}
      </a>
      </>
    );
  } else if (question) {
    const copy = t.questions[question.id];
    const picked = answers[question.id] ?? [];
    ({ title, hint } = copy);
    body =
      question.pick === "store" ? (
        <StoreQuestion
          copy={t.store}
          option={copy.option}
          value={picked[0]}
          onPick={(v) => {
            setAnswers((a) => ({ ...a, [question.id]: [v] }));
            go(step + 1);
          }}
        />
      ) : question.pick === "url" ? (
        <StoreAddress
          copy={t.store}
          lang={locale}
          url={website}
          state={store}
          onUrl={(v) => {
            setWebsite(v);
            if (store.status !== "idle") setStore({ status: "idle" });
          }}
          onAnalyze={() => void analyze()}
        />
      ) : question.pick === "one" ? (
        <ul role="radiogroup" aria-labelledby="step-title" className="tz-step-list">
          {question.options.map((id, i) => (
            <li key={id}>
              <button type="button" role="radio" aria-checked={picked[0] === id} className="tz-step-row" data-choice="" data-step-focus={i === 0 ? "" : undefined} onClick={() => { setAnswers((a) => ({ ...a, [question.id]: [id] })); go(step + 1); }}>
                <Radio on={picked[0] === id} />
                <span className="tz-step-row-title tz-tabular">{copy.option[id]}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <ul role="group" aria-labelledby="step-title" className="tz-step-list">
          {question.options.map((id, i) => {
            const on = picked.includes(id);
            return (
              <li key={id}>
                <button type="button" role="checkbox" aria-checked={on} className="tz-step-row" data-choice="" data-step-focus={i === 0 ? "" : undefined} onClick={() => { setError(null); setAnswers((a) => ({ ...a, [question.id]: on ? picked.filter((x) => x !== id) : [...picked, id] })); }}>
                  <Tick on={on} />
                  <span className="tz-step-row-title">{copy.option[id]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      );
  } else if (step === brandStep) {
    const copy = t.brand[segment ?? "online"];
    title = foundBrand ? t.store.brandTitle : copy.title;
    hint = foundBrand ? t.store.brandHint : hasStore ? "" : copy.hint;
    body = (
      <div className="flex flex-col gap-6">
        <label className="block">
          <span className="tz-step-label">{copy.brand}</span>
          <input data-step-focus="" value={brand} onChange={(e) => setBrand(e.target.value)} type="text" autoComplete="organization" className="tz-step-field" aria-invalid={error === "brand" || undefined} />
        </label>
        {/* Someone with a store was already asked for its address. */}
        {!hasStore && (
          <label className="block">
            <span className="tz-step-label">
              {copy.website}
              {optional}
            </span>
            <input value={website} onChange={(e) => setWebsite(e.target.value)} type="text" inputMode="url" autoComplete="url" placeholder={copy.websitePlaceholder} className="tz-step-field" />
          </label>
        )}
      </div>
    );
  } else if (step === sampleStep) {
    title = t.sample.title;
    hint = t.sample.hint[sampleSegment];
    body = (
      <SampleOffer
        copy={t.sample}
        segment={sampleSegment}
        optional={optional}
        value={sample}
        about={sampleAbout}
        onAbout={setSampleAbout}
        onPick={(id) => {
          setError(null);
          setSample(id);
          // A yes opens its own field; a no has nothing more to ask.
          if (id === "none") go(step + 1);
        }}
      />
    );
  } else {
    ({ title, hint } = t.contact);
    body = (
      <div className="flex flex-col gap-6">
        <label className="block">
          <span className="tz-step-label">{t.contact.email}</span>
          <input data-step-focus="" value={email} onChange={(e) => setEmail(e.target.value)} type="email" inputMode="email" autoComplete="email" className="tz-step-field" aria-invalid={error === "email" || undefined} />
          {better && (
            <button type="button" className="tz-step-fix" onClick={() => setEmail(better)}>
              {t.didYouMean(better)}
            </button>
          )}
        </label>
        <label className="block">
          <span className="tz-step-label">
            {t.contact.phone}
            {optional}
          </span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" className="tz-step-field" aria-invalid={error === "phone" || undefined} />
        </label>
        <label className="block">
          <span className="tz-step-label">
            {t.contact.note}
            {optional}
          </span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder={t.contact.notePlaceholder[segment ?? "online"]} className="tz-step-field tz-step-area" />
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

  const names = (q: Question) => (q.pick === "url" ? website.trim() : (answers[q.id] ?? []).map((id) => t.questions[q.id].option[id]).join(", "));
  const rows: SummaryRow[] = [
    { step: 0, label: t.summary.business, value: segment ? t.segment.option[segment].title : "" },
    ...questions.map((q, i) => ({ step: i + 1, label: t.summary.short[q.id], value: names(q) })),
    // A plan that came with the link has no step to go back to: its row is shown, not clickable.
    // A plan only shows when it came with the link. It has no step to go back to: the row is not clickable.
    ...(plan ? [{ step: Number.MAX_SAFE_INTEGER, label: t.summary.plan, value: plan === "unsure" ? t.plan.unsure : PLAN_NAME[plan] }] : []),
    { step: brandStep, label: t.summary.name, value: brand.trim() },
    ...(sampleStep > 0 ? [{ step: sampleStep, label: t.summary.sample, value: sample ? t.sample.short[sample] : "" }] : []),
    { step: TOTAL - 1, label: t.summary.email, value: EMAIL.test(email.trim()) ? email.trim() : "" },
  ];
  const summary = (
    <Summary
      copy={t.summary}
      rows={rows}
      current={step}
      reached={reached}
      onJump={go}
    />
  );

  return (
    <div className="tz-co" data-review={last ? "" : undefined}>
    <form onSubmit={onSubmit} noValidate data-step={stepName} className="tz-co-main">
      <div className="tz-step-progress" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={step + 1} aria-valuetext={t.progress(step + 1, TOTAL)}>
        <span className="tz-step-count tz-tabular">{t.progress(step + 1, TOTAL)}</span>
        <span className="tz-step-bar">
          <span style={{ transform: `scaleX(${(step + 1) / TOTAL})` }} />
        </span>
      </div>

      <div key={step} className="tz-step-panel">
        <h1 id="step-title" ref={heading} tabIndex={-1} className="tz-step-title">
          {title}
        </h1>
        {hint && <p className="tz-step-hint">{hint}</p>}
        <div className="tz-step-body">{body}</div>
        {error && t.wrong[error] && (
          <p role="alert" className="tz-step-error">
            {t.wrong[error]}
          </p>
        )}
      </div>

      {/* The review of the request shows only here, before sending. On wide screens it sits beside the form instead. */}
      {last && (
        <section className="tz-co-inline" aria-label={t.summary.title}>
          <h2 className="tz-co-title">{t.summary.title}</h2>
          {summary}
        </section>
      )}

      <div className="tz-step-actions">
        {step > 0 ? (
          <button type="button" className="tz-step-back" onClick={() => go(step - 1)}>
            {t.previous}
          </button>
        ) : (
          <span />
        )}
        {showNext && (
          <button type="submit" className="tz-step-next" disabled={sending}>
            {last ? (sending ? t.sending : t.send) : t.next}
          </button>
        )}
      </div>
      {last ? <p className="tz-step-privacy">{t.privacy}</p> : step < brandStep && <p className="tz-step-keys">{t.summary.keys}</p>}
    </form>

      {last && (
        <aside className="tz-co-side" aria-label={t.summary.title}>
          <h2 className="tz-co-title">{t.summary.title}</h2>
          {summary}
        </aside>
      )}
    </div>
  );
}

/** A piece of our own work for each kind of sample, close to what each kind of business would get. */
const SAMPLE_MEDIA: Record<Segment, { video: { src: string; poster: string }; photo: string }> = {
  online: { video: { src: "/reels/reel-01.mp4", poster: "/reels/reel-01.webp" }, photo: "/reels/hero/hero-photo-02.jpg" },
  realestate: { video: { src: "/reels/hero/hero-04.mp4", poster: "/reels/hero/hero-04.webp" }, photo: "/reels/hero/hero-03.webp" },
  youtube: { video: { src: "/reels/hero/hero-05.mp4", poster: "/reels/hero/hero-05.webp" }, photo: "/examples/youtube.jpg" },
  local: { video: { src: "/reels/reel-03.mp4", poster: "/reels/reel-03.webp" }, photo: "/reels/hero/hero-photo-07.jpg" },
};

/**
 * The free sample, offered with two pieces of our own work: a video that plays and a photo.
 * Picking one opens the field that says what it should show. Saying no is a quiet line under them.
 */
function SampleOffer({ copy, segment, optional, value, about, onAbout, onPick }: { copy: StartCopy["sample"]; segment: Segment; optional: ReactNode; value: Sample | null; about: string; onAbout: (v: string) => void; onPick: (v: Sample) => void }) {
  const media = SAMPLE_MEDIA[segment];
  const field = copy.field[segment];
  const video = useRef<HTMLVideoElement>(null);
  // The video only moves for people who have not asked for less motion.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) void video.current?.play().catch(() => {});
  }, []);
  const yes = value === "video" || value === "photo" ? value : null;
  return (
    <div className="tz-sample">
      <div role="radiogroup" aria-labelledby="step-title" className="tz-sample-pair" data-picked={yes ? "" : undefined}>
        {(["video", "photo"] as const).map((id, i) => (
          <button key={id} type="button" role="radio" aria-checked={value === id} className="tz-sample-tile" data-choice="" data-step-focus={i === 0 && !yes ? "" : undefined} onClick={() => onPick(id)}>
            {id === "video" ? (
              <video ref={video} src={media.video.src} poster={media.video.poster} muted loop playsInline preload="metadata" aria-hidden="true" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={media.photo} alt="" loading="lazy" decoding="async" />
            )}
            <span className="tz-sample-mark" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="tz-sample-caption">
              <span className="tz-sample-name">{copy.option[id].title}</span>
              <span className="tz-sample-free">{copy.free}</span>
            </span>
          </button>
        ))}
      </div>
      {yes && (
        <label key={yes} className="tz-sample-field block">
          <span className="tz-step-label">
            {field[yes]}
            {optional}
          </span>
          <input data-step-focus="" value={about} onChange={(e) => onAbout(e.target.value)} type="text" placeholder={field.placeholder} className="tz-step-field" />
          <span className="tz-sample-blank">{copy.blank}</span>
        </label>
      )}
      <button type="button" className="tz-sample-skip" data-choice="" aria-pressed={value === "none"} onClick={() => onPick("none")}>
        {copy.option.none.title}
      </button>
    </div>
  );
}

interface SummaryRow {
  step: number;
  label: string;
  value: string;
}

/** What has been answered so far, as label and value on hairlines. An answered row jumps back to its question. */
function Summary({ copy, rows, current, reached, onJump }: { copy: StartCopy["summary"]; rows: SummaryRow[]; current: number; reached: number; onJump: (step: number) => void }) {
  return (
    <div className="tz-co-summary">
      <dl>
        {rows.filter((row) => row.step !== current).map((row) => {
          const open = row.step <= reached && row.step !== current;
          const inner = (
            <>
              <dt>{row.label}</dt>
              <dd data-empty={row.value ? undefined : ""}>
                <span>{row.value || "—"}</span>
              </dd>
            </>
          );
          return open ? (
            <button key={row.label} type="button" className="tz-co-row" aria-label={copy.edit(row.label)} onClick={() => onJump(row.step)}>
              {inner}
            </button>
          ) : (
            <div key={row.label} className="tz-co-row" data-current={row.step === current ? "" : undefined}>
              {inner}
            </div>
          );
        })}
      </dl>
      <ul className="tz-co-notes">
        {copy.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

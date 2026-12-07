"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { StartCopy } from "@/i18n/start";
import { PLAN_NAME, type PlanId } from "@/lib/plans";
import type { Reason, StoreCheck } from "@/lib/store";

/** The beam is WebGL: its code is loaded only on the address step. */
const LaserFlow = dynamic(() => import("@/components/effects/LaserFlow"), { ssr: false });

export type StoreState = { status: "idle" } | { status: "loading" } | { status: "error" } | { status: "done"; check: StoreCheck };

/** The screen is filled one line at a time: five findings, the plan, then the preview of the store. */
const FACTS = 5;
const STEPS = FACTS + 2;
const STEP_MS = 520;
/** Width the store is laid out at inside the preview, before it is scaled down to fit. */
const PREVIEW_W = 1280;

function Mark({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {on ? <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  );
}

/** "Do you already have a store?" Either answer moves on; yes leads to the address step. */
export function StoreQuestion({ copy, option, value, onPick }: { copy: StartCopy["store"]; option: Record<string, string>; value: string | undefined; onPick: (value: "yes" | "no") => void }) {
  return (
    <ul role="radiogroup" aria-labelledby="step-title">
      {(["yes", "no"] as const).map((id, i) => (
        <li key={id}>
          <button type="button" role="radio" aria-checked={value === id} className="tz-step-row" data-choice="" data-step-focus={i === 0 ? "" : undefined} onClick={() => onPick(id)}>
            <span className="tz-step-radio" data-on={value === id || undefined} aria-hidden="true">
              <span />
            </span>
            <span className="min-w-0 flex-1">
              <span className="tz-step-row-title">{option[id]}</span>
              <span className="tz-step-row-sub">{id === "yes" ? copy.yesSub : copy.noSub}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * The store itself, scaled down. It comes through /api/store-preview, because stores forbid being framed directly.
 * That response sandboxes itself by header, so the frame carries no `sandbox` attribute (some embedded browsers refuse those).
 */
function Preview({ check, show }: { check: StoreCheck | null; show: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / PREVIEW_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The preview is the last thing to arrive: bring it into view if it landed below the fold.
  useEffect(() => {
    if (show && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) box.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [show]);

  return (
    <div ref={box} className="tz-laser-preview" data-on={show || undefined} aria-hidden="true">
      {show && check && (
        <iframe
          src={`/api/store-preview?url=${encodeURIComponent(check.url)}`}
          title={check.host}
          referrerPolicy="no-referrer"
          tabIndex={-1}
          style={{ inlineSize: PREVIEW_W, blockSize: PREVIEW_W * 0.625, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

/**
 * The store's address, optional. With an address, a beam of light falls and builds a screen;
 * the screen then fills in one finding at a time and ends on a preview of the store.
 */
export function StoreAddress({
  copy,
  url,
  state,
  rec,
  onUrl,
  onAnalyze,
}: {
  copy: StartCopy["store"];
  url: string;
  state: StoreState;
  rec: { plan: PlanId; reasons: Reason[] };
  onUrl: (url: string) => void;
  onAnalyze: () => void;
}) {
  const screen = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const loading = state.status === "loading";
  const check = state.status === "done" ? state.check : null;
  const active = loading || check !== null;
  /** How many lines of the screen are filled in so far. */
  const [filled, setFilled] = useState(0);

  // Bring the stage into view when the analysis starts.
  useEffect(() => {
    if (loading) stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [loading]);

  // Once the store has been read, write the screen one line at a time.
  useEffect(() => {
    if (!check) return setFilled(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setFilled(STEPS);
    setFilled(0);
    const timer = setInterval(() => setFilled((n) => (n >= STEPS ? (clearInterval(timer), n) : n + 1)), STEP_MS);
    return () => clearInterval(timer);
  }, [check]);

  const facts: [string, string, boolean][] = [
    [copy.platform, check?.platform ?? copy.unknown, Boolean(check?.platform)],
    [copy.products, check?.products == null ? copy.noCount : check.products >= 250 ? "250+" : String(check.products), check?.products != null],
    [copy.meta, check?.meta ? copy.found : copy.missing, Boolean(check?.meta)],
    [copy.google, check?.google ? copy.found : copy.missing, Boolean(check?.google)],
    [copy.tiktok, check?.tiktok ? copy.found : copy.missing, Boolean(check?.tiktok)],
  ];
  const host = check?.host ?? url.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").split("/")[0];

  return (
    <div className="tz-store">
      <label className="block">
        <span className="tz-step-label">{copy.url}</span>
        <span className="tz-store-bar">
          <input
            data-step-focus=""
            value={url}
            onChange={(e) => onUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && url.trim().length >= 4 && state.status === "idle") {
                e.preventDefault();
                onAnalyze();
              }
            }}
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder={copy.placeholder}
            className="tz-step-field"
          />
          <button type="button" className="tz-store-go" onClick={onAnalyze} disabled={loading || url.trim().length < 4}>
            {loading ? copy.analyzing : check ? copy.again : copy.analyze}
          </button>
        </span>
      </label>

      {state.status === "error" && (
        <p role="alert" className="tz-step-error">
          {copy.failed}
        </p>
      )}

      {/* Compiles the beam's shader ahead of the click, so the light starts without a hitch. */}
      {!active && (
        <div className="tz-laser-warm" aria-hidden="true">
          <LaserFlow paused intro={false} mouseInteraction={false} />
        </div>
      )}

      {active && (
        <div ref={stage} className="tz-laser">
          <div className="tz-laser-beam" aria-hidden="true">
            <LaserFlow surfaceRef={screen} beamPosition={0.5} color="#8f9bff" intensity={1.05} flare={0.9} spread={1} spill={0.7} fog={0.12} dust={1} mouseInteraction={false} />
          </div>
          <div ref={screen} className="tz-laser-screen" role="status" aria-busy={filled < STEPS}>
            <div className="tz-laser-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
              <b>{host}</b>
            </div>
            <div className="tz-laser-body">
              <h2 className="tz-store-host" data-on={check ? "" : undefined}>
                {check ? check.title || check.host : copy.analyzing}
              </h2>
              <dl>
                {facts.map(([label, text, on], i) => (
                  <div key={label} className="tz-store-fact" data-on={(filled > i && on) || undefined} data-filled={filled > i || undefined}>
                    <dt>{label}</dt>
                    <dd>
                      {filled > i ? (
                        <>
                          <Mark on={on} />
                          {text}
                        </>
                      ) : (
                        <i />
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="tz-store-rec" data-filled={filled > FACTS || undefined}>
                <span className="tz-step-label">{copy.recTitle}</span>
                {filled > FACTS ? (
                  <>
                    <strong>{PLAN_NAME[rec.plan]}</strong>
                    <p>{copy.because(rec.reasons.map((r) => copy.reasons[r]))}</p>
                  </>
                ) : (
                  <i />
                )}
              </div>
              <Preview check={check} show={filled >= STEPS} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

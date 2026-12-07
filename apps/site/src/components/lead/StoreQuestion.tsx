"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import type { StartCopy } from "@/i18n/start";
import { PLAN_NAME, type PlanId } from "@/lib/plans";
import type { Reason, StoreCheck } from "@/lib/store";

/** The beam is WebGL: loaded only when someone asks for the analysis. */
const LaserFlow = dynamic(() => import("@/components/effects/LaserFlow"), { ssr: false });

export type StoreState = { status: "idle" } | { status: "loading" } | { status: "error" } | { status: "done"; check: StoreCheck };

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
 * The store's address, optional. With an address, a beam of light falls and builds a screen:
 * inside it, the store as we found it and the plan that follows.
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
  // Fetch the beam's code while the visitor types, so the light starts the moment they ask.
  useEffect(() => void import("@/components/effects/LaserFlow"), []);
  // Bring the stage into view when the analysis starts.
  useEffect(() => {
    if (loading) stage.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [loading]);
  const check = state.status === "done" ? state.check : null;
  const facts: [string, string, boolean][] = check
    ? [
        [copy.platform, check.platform ?? copy.unknown, check.platform !== null],
        ...(check.products === null ? [] : ([[copy.products, check.products >= 250 ? "250+" : String(check.products), true]] as [string, string, boolean][])),
        [copy.meta, check.meta ? copy.found : copy.missing, check.meta],
        [copy.google, check.google ? copy.found : copy.missing, check.google],
        [copy.tiktok, check.tiktok ? copy.found : copy.missing, check.tiktok],
      ]
    : [];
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

      {(loading || check) && (
        <div ref={stage} className="tz-laser">
          <div className="tz-laser-beam" aria-hidden="true">
            <LaserFlow surfaceRef={screen} beamPosition={0.5} color="#8f9bff" intensity={1.05} flare={0.9} spread={1} spill={0.7} fog={0.12} dust={1} mouseInteraction={false} />
          </div>
          <div ref={screen} className="tz-laser-screen" role="status" aria-busy={loading}>
            <div className="tz-laser-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
              <b>{host}</b>
            </div>
            {check ? (
              <div className="tz-laser-body">
                {check.image && (
                  // eslint-disable-next-line @next/next/no-img-element -- the store's own share image, from any host
                  <img className="tz-laser-shot" src={check.image} alt="" referrerPolicy="no-referrer" onError={(e) => (e.currentTarget.style.display = "none")} />
                )}
                {check.title && <h2 className="tz-store-host">{check.title}</h2>}
                <dl>
                  {facts.map(([label, text, on]) => (
                    <div key={label} className="tz-store-fact" data-on={on || undefined}>
                      <dt>{label}</dt>
                      <dd>
                        <Mark on={on} />
                        {text}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="tz-store-rec">
                  <span className="tz-step-label">{copy.recTitle}</span>
                  <strong>{PLAN_NAME[rec.plan]}</strong>
                  <p>{copy.because(rec.reasons.map((r) => copy.reasons[r]))}</p>
                </div>
              </div>
            ) : (
              <div className="tz-laser-body tz-laser-wait">
                <p>{copy.analyzing}</p>
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

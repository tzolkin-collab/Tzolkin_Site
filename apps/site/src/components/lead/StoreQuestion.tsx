"use client";

import type { StartCopy } from "@/i18n/start";
import { PLAN_NAME, type PlanId } from "@/lib/plans";
import type { Reason, StoreCheck } from "@/lib/store";

export type StoreState = { status: "idle" } | { status: "loading" } | { status: "error" } | { status: "done"; check: StoreCheck };

function Mark({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {on ? <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M4 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  );
}

/**
 * "Do you already have a store?" Yes opens a field for its address; we read the store's home page
 * and show what we found and the plan that follows. No goes straight on.
 */
export function StoreQuestion({
  copy,
  option,
  value,
  url,
  state,
  rec,
  onPick,
  onUrl,
  onAnalyze,
}: {
  copy: StartCopy["store"];
  option: Record<string, string>;
  value: string | undefined;
  url: string;
  state: StoreState;
  rec: { plan: PlanId; reasons: Reason[] };
  onPick: (value: "yes" | "no") => void;
  onUrl: (url: string) => void;
  onAnalyze: () => void;
}) {
  const loading = state.status === "loading";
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

  return (
    <div>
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

      {value === "yes" && (
        <div className="tz-store">
          <label className="block">
            <span className="tz-step-label">{copy.url}</span>
            <span className="tz-store-bar">
              <input
                value={url}
                onChange={(e) => onUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && url.trim()) {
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

          {check && (
            <section className="tz-store-report" role="status">
              <h2 className="tz-store-host">{check.host}</h2>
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
            </section>
          )}
        </div>
      )}
    </div>
  );
}

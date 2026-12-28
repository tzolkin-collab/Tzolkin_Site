"use client";

import { useEffect, useState } from "react";
import { FACTORY_ITEMS } from "@/data/contact";
import { base, homeCopy, type Locale } from "@/i18n/home";
import { EXTRA_BAND, EXTRA_PERCENT, EXTRA_PERCENT_MAX, EXTRA_STEP, MIN_MONTHS, MODES, money, monthly, PLAN, PLAN_NAME, PRICE, TABLE, type Mode, type PlanId, type Region } from "@/lib/plans";

/** Business or Creator. It sits above the plans table only: that is where the choice changes what is on screen. */
export function ModeSwitch({ mode, onChange, locale, className = "" }: { mode: Mode; onChange: (mode: Mode) => void; locale: Locale; className?: string }) {
  const t = homeCopy[locale].plans;
  return (
    <div className={`mode-switch ${className}`} role="group" aria-label={t.modeLabel}>
      {MODES.map((id) => (
        <button key={id} type="button" className="mode-switch-btn tz-focus" aria-pressed={mode === id} onClick={() => onChange(id)}>
          {t.mode[id].name}
        </button>
      ))}
    </div>
  );
}

/**
 * The plans of one audience as a comparison table on hairlines.
 * Wide screens show every plan; on phones the tabs pick one column and the table reads as label and value.
 */
export function PlansTable({ locale, mode, onMode }: { locale: Locale; mode: Mode; onMode: (mode: Mode) => void }) {
  const t = homeCopy[locale].plans;
  const region: Region = locale === "pt" ? "BR" : "US";
  const { plans, features } = TABLE[mode];
  const [shown, setShown] = useState<PlanId>(plans[1]);
  // Switching audience changes the columns: show the first paid plan of the new one.
  useEffect(() => setShown(TABLE[mode].plans[1]), [mode]);
  const start = (plan: string) => `${base[locale]}/start?${mode === "creator" ? "for=youtube&" : ""}plan=${plan}`;

  return (
    <section className="section-plans" id="plans" aria-labelledby="plans-title" data-mode={mode}>
      <div className="plans-shell">
        <div className="plans-head">
          <div>
            <h1 className="h2" id="plans-title">
              {t.mode[mode].title}
            </h1>
            <p className="t1">{t.mode[mode].lead}</p>
          </div>
          {MODES.length > 1 && <ModeSwitch mode={mode} onChange={onMode} locale={locale} />}
        </div>

        <div className="plans-tabs" role="group" aria-label={t.mode[mode].title}>
          {plans.map((id) => (
            <button key={id} type="button" className="plans-tab tz-focus" aria-pressed={shown === id} onClick={() => setShown(id)}>
              {PLAN_NAME[id]}
            </button>
          ))}
        </div>

        <div className="plans-table" data-show={shown} data-cols={plans.length}>
          <table>
            <thead>
              <tr>
                <td />
                {plans.map((id) => {
                  const total = monthly(id, region);
                  return (
                    <th key={id} scope="col" data-plan={id}>
                      <span className="plan-name">{PLAN_NAME[id]}</span>
                      <span className="plan-tagline">{mode === "creator" && id === "free" ? t.tagline.freeCreator : t.tagline[id]}</span>
                      <span className="plan-price">
                        <span className="plan-amount">{money(PRICE[region][id].perVideo, region)}</span>
                        <span className="plan-unit">{t.perVideo}</span>
                      </span>
                      <span className="plan-total">{total === null ? t.onDemand : t.perMonth(money(total, region))}</span>
                      <span className="plan-total">{total === null ? t.noMinimum : MIN_MONTHS[id] ? t.minimum(MIN_MONTHS[id]) : t.cancel}</span>
                      <a className="btn2 plan-cta tz-focus" href={start(id)} data-cta={`plan-${id}`}>
                        {t.choose(PLAN_NAME[id])}
                      </a>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {(["videos", "statics"] as const).map((row) => (
                <tr key={row}>
                  <th scope="row">{t.mode[mode][row]}</th>
                  {plans.map((id) => (
                    <td key={id} data-plan={id} className="plan-count">
                      {PLAN[id][row] ?? t.onDemandCell}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">
                  {t.extra}
                  <span className="plan-row-note">
                    {mode === "business"
                      ? t.extraNoteBusiness(EXTRA_BAND, EXTRA_PERCENT, EXTRA_PERCENT_MAX, money(EXTRA_STEP[region], region))
                      : t.extraNote(money(EXTRA_STEP[region], region))}
                  </span>
                </th>
                {plans.map((id) => (
                  <td key={id} data-plan={id} className="plan-count">
                    {money(PRICE[region][id].extra, region)}
                    {PRICE[region][id].extraFloor < PRICE[region][id].extra && (
                      <span className="plan-row-note">{t.extraDown(money(PRICE[region][id].extraFloor, region))}</span>
                    )}
                  </td>
                ))}
              </tr>
              {features.map((feature) => (
                <tr key={feature}>
                  <th scope="row">
                    {t.feature[feature]}
                    {FACTORY_ITEMS[feature] && (
                      <a className="plan-row-link tz-focus" href={FACTORY_ITEMS[feature]} target="_blank" rel="noreferrer" data-cta={`factory-${feature}`}>
                        {t.factory}
                      </a>
                    )}
                  </th>
                  {plans.map((id) => {
                    const has = PLAN[id].includes.includes(feature);
                    return (
                      <td key={id} data-plan={id} data-has={has || undefined}>
                        {has ? (
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" role="img" aria-label={t.included}>
                            <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <span role="img" aria-label={t.notIncluded}>
                            –
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {mode === "business" && (
          <div className="plans-enterprise">
            <div>
              <h2 className="plan-name">{t.enterprise.title}</h2>
              <p className="t2">{t.enterprise.body}</p>
            </div>
            <a className="btn2 tz-focus" href={start("enterprise")} data-cta="plan-enterprise">
              {t.enterprise.cta}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

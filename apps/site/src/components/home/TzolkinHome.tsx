"use client";

import { SegmentMarks } from "@/components/lead/SegmentMarks";
import { SEGMENTS } from "@/lib/lead";
import { EXTRA_STEP, FEATURES, money, monthly, PLAN, PLAN_NAME, PLANS, PRICE, type PlanId, type Region } from "@/lib/plans";
import { useEffect, useRef, useState } from "react";
import {
  FRAMES_MANIFEST,
  HERO_PHONE_REELS,
} from "@/data/tzolkin-experience";
import {
  mountTzolkinEngine,
  type TzolkinEngineController,
} from "@/lib/tzolkin-engine";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { base, homeCopy, type Locale } from "@/i18n/home";
import "@/app/tzolkin-home.css";

/**
 * One example for each sentence of the second section, same order as `manifesto`, shown one at a time:
 * what we make (property, store, channel), one finished piece, and a batch of variations.
 * Stills come from the reels already on the page, plus two stock photos (public/examples/SOURCE.md),
 * until the real examples are chosen.
 */
const PROOF_EXAMPLES: readonly (readonly string[])[] = [
  ["/reels/hero/hero-04.webp", "/reels/hero/hero-photo-01.jpg", "/examples/youtube.jpg"],
  ["/examples/editor.jpg"],
  ["/reels/hero/hero-photo-02.jpg", "/reels/hero/hero-03.webp", "/reels/hero/hero-photo-07.jpg", "/reels/hero/hero-photo-01.jpg", "/reels/hero/hero-05.webp", "/reels/hero/hero-04.webp"],
];

export function TzolkinHome({ locale = "en" }: { locale?: Locale }) {
  const t = homeCopy[locale];
  const region: Region = locale === "pt" ? "BR" : "US";
  const reels = HERO_PHONE_REELS.map((reel, i) => ({ ...reel, ...t.reels[i] }));
  const rootRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<TzolkinEngineController | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  /* Which plan the phone layout shows; wide screens show all four. */
  const [shownPlan, setShownPlan] = useState<PlanId>("starter");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }

    const controller = mountTzolkinEngine(root, {
      manifest: FRAMES_MANIFEST,
      heroPhoneReels: HERO_PHONE_REELS,
    });
    engineRef.current = controller;

    return () => {
      controller.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  /* The header gets its glass and hairline as soon as the page leaves the top. */
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDrawer = () => setMenuOpen(false);

  return (
    <div ref={rootRef} className="tz-home is-intro-active">
      {/* Persistent Dual-Mode 60FPS Background Canvas (ffmpeg frames OR WebGL) */}
      <div className="bg-stage" id="bg-stage" aria-hidden="true">
        <canvas className="bg-canvas" id="bg-canvas" />
        <div className="bg-vignette" />
      </div>

      {/* Ring-Mounted Front-Facing iPhone -> Instagram Reels Portal */}
      <div
        className="portal-phone-stage"
        id="portal-phone-stage"
        aria-hidden="true"
      >
        <div className="portal-phone-frame" id="portal-phone-frame">
          <span className="phone-btn phone-btn-power" />
          <span className="phone-btn phone-btn-vol-up" />
          <span className="phone-btn phone-btn-vol-down" />
          <div className="phone-screen">
            <div className="phone-island">
              <span className="phone-camera-lens" />
            </div>
            <div className="ig-feed">
              {reels.map((reel, idx) => (
                <div
                  key={reel.src}
                  data-reel-index={idx}
                  className={`ig-slide ${idx === 0 ? "is-active" : "is-queued"}`}
                >
                  {reel.mediaType === "image" ? (
                    <img
                      className="ig-video ig-photo"
                      src={reel.src}
                      alt={reel.title}
                      loading="eager"
                      decoding="async"
                    />
                  ) : (
                    <video
                      className="ig-video"
                      src={reel.src}
                      poster={reel.poster}
                      muted
                      loop
                      playsInline
                      preload="auto"
                      disablePictureInPicture
                    />
                  )}
                  <div className="ig-slide-ui">
                    <div className="ig-rail">
                      <div className="ig-rail-action">
                        <svg
                          className="ig-icon"
                          viewBox="0 0 24 24"
                          width={22}
                          height={22}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.6 5 6.8 5c1.9 0 3.4 1 4.2 2.4h2C13.8 6 15.3 5 17.2 5c3.2 0 5.2 3 4 6.3-1.7 4.5-9.2 9.2-9.2 9.2z" />
                        </svg>
                        <span className="ig-rail-count tz-tabular">
                          {reel.likes}
                        </span>
                      </div>
                      <div className="ig-rail-action">
                        <svg
                          className="ig-icon"
                          viewBox="0 0 24 24"
                          width={22}
                          height={22}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path d="M20 11.5a8 8 0 0 1-11.5 7.2L4 20l1.3-4.2A8 8 0 1 1 20 11.5z" />
                        </svg>
                        <span className="ig-rail-count tz-tabular">
                          {reel.comments}
                        </span>
                      </div>
                      <div className="ig-rail-action">
                        <svg
                          className="ig-icon"
                          viewBox="0 0 24 24"
                          width={22}
                          height={22}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.75}
                        >
                          <path d="M21 4L10 14" />
                          <path d="M21 4l-6.5 16-3.8-6.7L4 9.5 21 4z" />
                        </svg>
                        <span className="ig-rail-count tz-tabular">
                          {reel.shares}
                        </span>
                      </div>
                      <svg
                        className="ig-icon"
                        viewBox="0 0 24 24"
                        width={20}
                        height={20}
                        fill="currentColor"
                      >
                        <circle cx="12" cy="6" r="1.5" />
                        <circle cx="12" cy="12" r="1.5" />
                        <circle cx="12" cy="18" r="1.5" />
                      </svg>
                      <span className="ig-audio-disc" />
                    </div>
                    <div className="ig-bottom">
                      <div className="ig-author">
                        <span className="ig-avatar">
                          <TzolkinLogo className="ig-avatar-mark" />
                        </span>
                        <div className="ig-author-meta">
                          <span className="ig-handle">tzolkin.studio</span>
                          <span className="ig-sponsored">{t.phone.sponsored}</span>
                        </div>
                      </div>
                      <p className="ig-caption">{reel.caption}</p>
                      <div className="ig-cta-bar">
                        <span>{t.phone.learnMore}</span>
                        <span aria-hidden="true">›</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="ig-ring-glare" id="portal-ring-glare" />
            <div className="ig-top-bar">
              <span className="ig-reels-label">Reels</span>
              <svg
                className="ig-icon"
                viewBox="0 0 24 24"
                width={20}
                height={20}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="12" cy="13" r="3.2" />
                <path d="M8.5 6l1.2-2h4.6l1.2 2" />
              </svg>
            </div>
            <div className="ig-progress-track">
              <span className="ig-progress-fill" id="portal-ig-progress" />
            </div>
            <div className="phone-home-bar" />
          </div>
        </div>
      </div>

      {/* BEAT 0: Automatic Opening Intro (TZOLKIN rises into top nav) */}
      <div className="hero-intro" id="hero-intro" aria-hidden="true">
        <span className="intro-wordmark" id="intro-wordmark">
          <span className="intro-logo-slot">
            <video
              id="intro-logo-video"
              className="tz-logo-video"
              src="/logotzolkin-animado.webm"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
            />
            <TzolkinLogo className="tz-logo-fallback" />
          </span>
          <span className="intro-wordmark-text">TZOLKIN</span>
        </span>
      </div>

      {/* Full-width bar: clear over the hero, glass once the page moves */}
      <header
        className={`nav${menuOpen ? " is-menu-open" : ""}${scrolled ? " is-scrolled" : ""}`}
        id="site-nav"
      >
        <div className="nav-inner">
          <a href="#show" className="nav-brand tz-focus" id="nav-brand-link">
            <span className="nav-brand-media" aria-hidden="true">
              <video
                id="nav-logo-video"
                className="tz-logo-video"
                src="/logotzolkin-animado.webm"
                poster="/brand/tzolkin-logo.png"
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
              />
              <TzolkinLogo className="tz-logo-fallback" />
            </span>
            <span className="nav-brand-text">TZOLKIN</span>
          </a>

          <nav aria-label={t.nav.primary} className="nav-menu-desktop">
            <ul className="nav-links">
              <li>
                <a className="lnk tz-focus" href="#tunnel">
                  {t.nav.work}
                </a>
              </li>
              <li>
                <a className="lnk tz-focus" href="#thesis">
                  {t.nav.thesis}
                </a>
              </li>
              <li>
                <a className="lnk tz-focus" href="#segments">
                  {t.nav.engage}
                </a>
              </li>
              <li>
                <a className="lnk tz-focus" href="#plans">
                  {t.nav.plans}
                </a>
              </li>
            </ul>
          </nav>

          <div className="nav-actions">
            <RegionMenu locale={locale} />
            <a href={`${base[locale]}/start`} className="btn-nav tz-focus" data-cta="nav">
              {t.nav.cta}
            </a>
            <button
              type="button"
              className={`nav-menu-btn tz-focus${menuOpen ? " is-open" : ""}`}
              id="nav-menu-btn"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="nav-menu-lines" aria-hidden="true">
                <span className="nav-menu-line" />
                <span className="nav-menu-line" />
              </span>
            </button>
          </div>
        </div>

        <div
          className={`nav-drawer${menuOpen ? " is-open" : ""}`}
          id="nav-drawer"
          aria-hidden={!menuOpen}
        >
          <nav className="drawer-links" aria-label={t.nav.mobile}>
            <a
              className="drawer-lnk tz-focus"
              href="#show"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.show}
            </a>
            <a
              className="drawer-lnk tz-focus"
              href="#tunnel"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.work}
            </a>
            <a
              className="drawer-lnk tz-focus"
              href="#thesis"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.thesis}
            </a>
            <a
              className="drawer-lnk tz-focus"
              href="#segments"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.engage}
            </a>
            <a
              className="drawer-lnk tz-focus"
              href="#plans"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.plans}
            </a>
          </nav>

          <div className="drawer-footer">
            <a
              className="btn drawer-cta tz-focus"
              href={`${base[locale]}/start`}
              data-cta="drawer"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.cta}
            </a>
            <a
              className="drawer-mail tz-focus"
              href="mailto:hello@tzolkin.studio"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              hello@tzolkin.studio
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* BEAT 1 & BEAT 2: Pinned 2-State Hero Stage */}
        <section
          className="section-hero"
          id="show"
          aria-labelledby="hero-headline-a"
        >
          <div className="hero-sticky">
            <div className="hero-content-shell">
              {/* Hero State A */}
              <article className="card" id="hero-state-a">
                <p className="hero-kicker">{t.hero.kicker}</p>
                <h1 className="h1 hero-title" id="hero-headline-a">
                  {t.hero.title}
                </h1>
                <p className="t1">
                  {t.hero.lead}
                </p>
                <div className="hero-actions">
                  <a href={`${base[locale]}/start`} className="btn tz-focus" data-cta="hero">
                    {t.hero.cta}
                  </a>
                  <a href="#tunnel" className="btn2 tz-focus" data-cta="hero-feed">
                    {t.hero.feed}
                  </a>
                </div>
              </article>

              {/* Hero State B */}
              <article className="card2" id="hero-state-b" aria-hidden="true">
                <h2 className="h2">{t.hero.title2}</h2>
                <p className="t1">
                  {t.hero.lead2}
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* STAGE 03: Theatre Stage (Left iPhone Auto-Scroll + Right Editorial Panel) */}
        <section
          className="section-tunnel section-theatre"
          id="tunnel"
          aria-label={t.aria.theatre}
        >
          <div className="tunnel-sticky theatre-sticky">
            <div className="theatre-layout">
              <div className="theatre-phone-spacer" aria-hidden="true" />
              <aside
                className="theatre-panel"
                id="theatre-panel"
                aria-live="polite"
              >
                <div className="theatre-copy-stack">
                  {reels.map((reel, idx) => (
                    <article
                      key={reel.src}
                      className={`theatre-copy-item${idx === 0 ? " is-active" : ""}`}
                      data-theatre-index={idx}
                      aria-hidden={idx === 0 ? "false" : "true"}
                    >
                      {/* One promise per reel: the phone plays the work, the text says how we work. */}
                      <h2 className="theatre-title">{t.perks.slides[idx]?.title ?? reel.title}</h2>
                      <p className="t1 theatre-desc">{t.perks.slides[idx]?.body ?? reel.description}</p>
                    </article>
                  ))}
                </div>
                <div className="theatre-progress-dots" aria-hidden="true">
                  {reels.map((reel, idx) => (
                    <span
                      key={reel.src}
                      className={`theatre-dot${idx === 0 ? " is-active" : ""}`}
                      data-theatre-dot={idx}
                    />
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* FOLD 3: Scroll-Driven Manifesto */}
        <section
          className="section-manifesto"
          id="thesis"
          aria-label={t.aria.thesis}
        >
          <div className="manifesto-sticky">
            <div className="manifesto-shell">
              <div className="manifesto-rail" aria-hidden="true">
                <div className="manifesto-rail-fill" id="manifesto-rail-fill" />
              </div>
              <div className="manifesto-lines">
                {t.manifesto.map((line, index) => (
                  <p key={line} className="manifesto-line" data-manifesto-index={index}>
                    {line}
                  </p>
                ))}
              </div>
              {/* One example at a time: the engine shows the one that belongs to the lit sentence. */}
              <div className="manifesto-stage" aria-hidden="true">
                {PROOF_EXAMPLES.map((group, index) => (
                  <div key={group[0]} className="proof-example" data-example={index}>
                    {group.map((src, i) => (
                      <figure key={src}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- local stills, sized by the grid */}
                        <img src={src} alt="" loading="lazy" decoding="async" />
                        {index === 0 && <figcaption>{t.proofLabels[i]}</figcaption>}
                      </figure>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FOLD 3.5: Who it is for. Each row opens the request on its own path. */}
        <section className="section-segments" id="segments" aria-labelledby="segments-title">
          <div className="segments-shell">
            <div className="segments-head">
              <h2 className="h2" id="segments-title">
                {t.segments.title}
              </h2>
              <p className="t1">{t.segments.lead}</p>
            </div>
            <ul className="segments-list">
              {SEGMENTS.map((id) => (
                <li key={id}>
                  <a href={`${base[locale]}/start?for=${id}`} className="segment-row tz-focus" data-cta={`segment-${id}`}>
                    <SegmentMarks segment={id} />
                    <span className="segment-name">{t.segments.rows[id].name}</span>
                    <span className="t2 segment-line">{t.segments.rows[id].line}</span>
                    <span className="segment-go">
                      {t.segments.go}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plans: one table to compare, read as rows on hairlines. On phones the tabs pick the column. */}
        <section className="section-plans" id="plans" aria-labelledby="plans-title">
          <div className="plans-shell">
            <div className="plans-head">
              <h2 className="h2" id="plans-title">
                {t.plans.title}
              </h2>
              <p className="t1">{t.plans.lead}</p>
            </div>

            <div className="plans-tabs" role="group" aria-label={t.plans.title}>
              {PLANS.map((id) => (
                <button key={id} type="button" className="plans-tab tz-focus" aria-pressed={shownPlan === id} onClick={() => setShownPlan(id)}>
                  {PLAN_NAME[id]}
                </button>
              ))}
            </div>

            <div className="plans-table" data-show={shownPlan}>
              <table>
                <thead>
                  <tr>
                    <td />
                    {PLANS.map((id) => {
                      const total = monthly(id, region);
                      return (
                        <th key={id} scope="col" data-plan={id}>
                          <span className="plan-name">{PLAN_NAME[id]}</span>
                          <span className="plan-tagline">{t.plans.tagline[id]}</span>
                          <span className="plan-price">
                            <span className="plan-amount">{money(PRICE[region][id].perVideo, region)}</span>
                            <span className="plan-unit">{t.plans.perVideo}</span>
                          </span>
                          <span className="plan-total">{total === null ? t.plans.onDemand : t.plans.perMonth(money(total, region))}</span>
                          <a className="btn2 plan-cta tz-focus" href={`${base[locale]}/start?plan=${id}`} data-cta={`plan-${id}`}>
                            {t.plans.choose(PLAN_NAME[id])}
                          </a>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {(["videos", "statics"] as const).map((row) => (
                    <tr key={row}>
                      <th scope="row">{t.plans[row]}</th>
                      {PLANS.map((id) => (
                        <td key={id} data-plan={id} className="plan-count">
                          {PLAN[id][row] ?? t.plans.onDemandCell}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <th scope="row">
                      {t.plans.extra}
                      <span className="plan-row-note">{t.plans.extraNote(money(EXTRA_STEP[region], region))}</span>
                    </th>
                    {PLANS.map((id) => (
                      <td key={id} data-plan={id} className="plan-count">
                        {money(PRICE[region][id].extra, region)}
                        {PRICE[region][id].extraFloor < PRICE[region][id].extra && (
                          <span className="plan-row-note">{t.plans.extraDown(money(PRICE[region][id].extraFloor, region))}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  {FEATURES.map((feature) => (
                    <tr key={feature}>
                      <th scope="row">{t.plans.feature[feature]}</th>
                      {PLANS.map((id) => {
                        const has = PLAN[id].includes.includes(feature);
                        return (
                          <td key={id} data-plan={id} data-has={has || undefined}>
                            {has ? (
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" role="img" aria-label="✓">
                                <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            ) : (
                              <span aria-label="—">–</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="plans-enterprise">
              <div>
                <h3 className="plan-name">{t.plans.enterprise.title}</h3>
                <p className="t2">{t.plans.enterprise.body}</p>
              </div>
              <a className="btn2 tz-focus" href={`${base[locale]}/start?plan=enterprise`} data-cta="plan-enterprise">
                {t.plans.enterprise.cta}
              </a>
            </div>
          </div>
        </section>

        {/* Footer, after Linear: one centred last call, then the map of the site. */}
        <section className="section-end">
          <div className="foot-call">
            <h2 className="foot-call-title">{t.perks.slides[0].title}</h2>
            <p>{t.perks.slides[0].body}</p>
            <div className="foot-call-actions">
              <a className="btn tz-focus" href={`${base[locale]}/start`} data-cta="footer">
                {t.footer.start}
              </a>
              <a className="btn2 tz-focus" href="mailto:hello@tzolkin.studio" data-cta="footer-mail">
                {t.footer.talk}
              </a>
            </div>
          </div>

          <footer className="foot">
            <div className="foot-inner">
            <div className="foot-grid">
              <div className="foot-about">
                <span className="nav-brand">
                  <TzolkinLogo className="nav-brand-mark" />
                  <span>TZOLKIN</span>
                </span>
                <p>{t.hero.lead}</p>
              </div>
              <nav className="foot-col" aria-label={t.footer.site}>
                <h3>{t.footer.site}</h3>
                <ul>
                  <li><a className="tz-focus" href="#tunnel">{t.nav.work}</a></li>
                  <li><a className="tz-focus" href="#thesis">{t.nav.thesis}</a></li>
                  <li><a className="tz-focus" href="#segments">{t.nav.engage}</a></li>
                  <li><a className="tz-focus" href="#plans">{t.nav.plans}</a></li>
                </ul>
              </nav>
              <nav className="foot-col" aria-label={t.footer.audiences}>
                <h3>{t.footer.audiences}</h3>
                <ul>
                  {SEGMENTS.map((id) => (
                    <li key={id}>
                      <a className="tz-focus" href={`${base[locale]}/start?for=${id}`} data-cta={`footer-${id}`}>
                        {t.segments.rows[id].name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="foot-col">
                <h3>{t.footer.contact}</h3>
                <ul>
                  <li><a className="tz-focus" href="mailto:hello@tzolkin.studio">hello@tzolkin.studio</a></li>
                  <li><a className="tz-focus" href={`${base[locale]}/start`} data-cta="footer-link">{t.footer.start}</a></li>
                </ul>
              </div>
            </div>

            <div className="foot-base">
              <span>© {new Date().getFullYear()} Tzolkin</span>
              <button
                type="button"
                className="lnk-btn tz-focus"
                id="replay-intro"
                onClick={() => engineRef.current?.replayIntro()}
              >
                {t.footer.replay}
              </button>
            </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

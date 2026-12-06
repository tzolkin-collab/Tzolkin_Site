"use client";

import { SegmentMarks } from "@/components/lead/SegmentMarks";
import { SEGMENTS } from "@/lib/lead";
import { useEffect, useRef, useState } from "react";
import {
  ENGAGEMENT_TRACKS,
  FRAMES_MANIFEST,
  HERO_PHONE_REELS,
  type EngagementTrackId,
} from "@/data/tzolkin-experience";
import {
  mountTzolkinEngine,
  type TzolkinEngineController,
} from "@/lib/tzolkin-engine";
import { RegionMenu } from "@/components/layout/RegionMenu";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import { base, homeCopy, type Locale } from "@/i18n/home";
import "@/app/tzolkin-home.css";

export function TzolkinHome({ locale = "en" }: { locale?: Locale }) {
  const t = homeCopy[locale];
  const reels = HERO_PHONE_REELS.map((reel, i) => ({ ...reel, ...t.reels[i] }));
  const rootRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<TzolkinEngineController | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const perksTrack = useRef<HTMLOListElement>(null);
  const [perkEdge, setPerkEdge] = useState<"start" | "middle" | "end">("start");
  const syncPerks = () => {
    const el = perksTrack.current;
    if (!el) return;
    setPerkEdge(el.scrollLeft < 8 ? "start" : el.scrollLeft + el.clientWidth > el.scrollWidth - 8 ? "end" : "middle");
  };
  const movePerks = (dir: 1 | -1) => {
    const el = perksTrack.current;
    const slide = el?.querySelector<HTMLElement>(".perk");
    if (!el || !slide) return;
    el.scrollBy({ left: dir * (slide.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: "smooth" });
  };
  const [activeTrackId, setActiveTrackId] =
    useState<EngagementTrackId>("test-batch");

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

  const closeDrawer = () => setMenuOpen(false);
  const activeTrackIndex = Math.max(
    0,
    ENGAGEMENT_TRACKS.findIndex((track) => track.id === activeTrackId)
  );
  const baseTrack = ENGAGEMENT_TRACKS[activeTrackIndex] ?? ENGAGEMENT_TRACKS[0];
  const activeTrack = { ...baseTrack, ...t.tracks[baseTrack.id], ctaHref: `${base[locale]}${baseTrack.ctaHref}` };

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

      {/* Transparent Floating Navigation Bar */}
      <header
        className={`nav${menuOpen ? " is-menu-open" : ""}`}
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
                <a className="lnk tz-focus" href="#offers">
                  {t.nav.engage}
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
              href="#offers"
              tabIndex={menuOpen ? undefined : -1}
              onClick={closeDrawer}
            >
              {t.nav.engage}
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
                      <h2 className="theatre-title">{reel.title}</h2>
                      <p className="t1 theatre-desc">{reel.description}</p>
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
                  <p
                    key={line}
                    className="manifesto-line"
                    data-manifesto-index={index}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What you get, one promise per slide. Native horizontal scroll; the arrows move one slide. */}
        <section className="section-perks" id="how" aria-label={t.perks.label}>
          <div className="perks-shell">
            <div className="perks-nav">
              <button type="button" className="perks-arrow tz-focus" aria-label={t.perks.previous} disabled={perkEdge === "start"} onClick={() => movePerks(-1)}>
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M12 7H2M6 3 2 7l4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
              <button type="button" className="perks-arrow tz-focus" aria-label={t.perks.next} disabled={perkEdge === "end"} onClick={() => movePerks(1)}>
                <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>
            </div>
          </div>
          <ol className="perks-track" ref={perksTrack} onScroll={syncPerks} tabIndex={0} aria-label={t.perks.label}>
            {t.perks.slides.map((slide, index) => (
              <li key={slide.title} className="perk">
                <span className="perk-number tz-tabular" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="perk-title">{slide.title}</h3>
                <p className="t2">{slide.body}</p>
              </li>
            ))}
          </ol>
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

        {/* FOLD 4: Interactive 3D Deliverable Stage + Minimal Footer */}
        <section
          className="section-engage"
          id="offers"
          aria-label={t.aria.offers}
        >
          <div className="engage-shell">
            <div className="engage-copy">
              <h2 className="h2">{t.offersTitle}</h2>

              <div
                className="engage-tabs"
                role="tablist"
                aria-label={t.aria.tracks}
                data-active-index={activeTrackIndex}
              >
                <span className="engage-tab-indicator" aria-hidden="true" />
                {ENGAGEMENT_TRACKS.map((track) => {
                  const selected = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      id={`tab-${track.id}`}
                      aria-selected={selected}
                      aria-controls="engage-panel"
                      className="engage-tab tz-focus"
                      onClick={() => setActiveTrackId(track.id)}
                    >
                      {track.title}
                    </button>
                  );
                })}
              </div>

              <article
                className="engage-panel"
                id="engage-panel"
                role="tabpanel"
                aria-labelledby={`tab-${activeTrack.id}`}
              >
                <div className="engage-panel-head">
                  <h3 className="engage-title">{activeTrack.title}</h3>
                  <span className="t3 tz-tabular engage-cadence">
                    {activeTrack.cadence}
                  </span>
                </div>
                <p className="t1 engage-lead">{activeTrack.description}</p>
                <dl className="engage-specs">
                  {activeTrack.specs.map((spec) => (
                    <div key={spec.label} className="engage-spec-row">
                      <dt className="t3">{spec.label}</dt>
                      <dd className="t2 engage-spec-val">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="engage-actions">
                  <a
                    href={activeTrack.ctaHref}
                    data-cta={`offers-${activeTrack.id}`}
                    className={`${activeTrack.variant === "primary" ? "btn" : "btn2"} tz-focus`}
                  >
                    {activeTrack.ctaLabel}
                  </a>
                  <a
                    className="engage-mail tz-focus"
                    href="mailto:hello@tzolkin.studio?subject=TZOLKIN%20Inquiry"
                  >
                    hello@tzolkin.studio
                  </a>
                </div>
              </article>
            </div>

            <div className="engage-stage" aria-hidden="true">
              <div className="deliverable-rig" data-track={activeTrack.id}>
                <div className="rig-head">
                  <span className="t3">{activeTrack.deliverableTitle}</span>
                  <span className="t3 tz-tabular">{activeTrack.cadence}</span>
                </div>

                <div className="rig-metric-wrap">
                  <div className="rig-metric tz-tabular">
                    {activeTrack.deliverableMetric}
                  </div>
                  <div className="t3">{activeTrack.deliverableSub}</div>
                </div>

                <div className="rig-planes">
                  {activeTrack.matrixLayers.map((layerLabel, layerIdx) => {
                    const isBatch = activeTrack.id === "test-batch";
                    const slotCount = isBatch ? 10 : 4;
                    return (
                      <div
                        key={layerLabel}
                        className="deliverable-plane"
                        data-layer={layerIdx}
                      >
                        <span className="plane-label">{layerLabel}</span>
                        <div
                          className="plane-slots"
                          data-mode={isBatch ? "matrix" : "weekly"}
                        >
                          {Array.from({ length: slotCount }, (_, slotIdx) => (
                            <span key={slotIdx} className="plane-slot" />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <footer className="nav-footer">
            <div className="footer-inner">
              <span className="nav-brand">
                <TzolkinLogo className="nav-brand-mark" />
                <span>TZOLKIN</span>
              </span>
              <div className="footer-links">
                <button
                  type="button"
                  className="lnk-btn tz-focus"
                  id="replay-intro"
                  onClick={() => engineRef.current?.replayIntro()}
                >
                  {t.footer.replay}
                </button>
                <a
                  className="lnk tz-focus"
                  href={`${base[locale]}/start`}
                  data-cta="footer"
                >
                  {t.footer.start}
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

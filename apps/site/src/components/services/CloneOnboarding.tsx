"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Phone } from "@/components/cases/Devices";
import { TzolkinLogo } from "@/components/ui/TzolkinLogo";
import type { Locale } from "@/i18n/home";
import { servicesCopy } from "@/i18n/services";
import { Wave } from "./Wave";

const STAY = 3600;

/**
 * What we ask of someone before cloning them, one request per screen. It plays through once while on screen and rests on the last step;
 * choosing a step takes over. The texts of all steps are always visible, so nothing moves when the screen changes.
 */
export function CloneOnboarding({ locale }: { locale: Locale }) {
  const t = servicesCopy[locale].onboarding;
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [auto, setAuto] = useState(true);
  const [still, setStill] = useState(false);
  const last = t.steps.length - 1;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      setStill(true);
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.45 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), STAY);
    return () => clearTimeout(timer);
  }, [auto, visible, step, last]);

  useEffect(() => {
    if (step === 3 && visible && !still) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [step, visible, still]);

  const check = <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  const screens = [
    <div key="photos" className="ob-photos">
      {(["frente", "perto", "lugar"] as const).map((id, i) => (
        <figure key={id}>
          <Image src={`/services/clone-${id}.webp`} alt="" fill sizes="240px" />
          <figcaption>{check}{t.photos[i]}</figcaption>
        </figure>
      ))}
      <p>{t.photosTip}</p>
    </div>,
    <div key="voice" className="ob-voice">
      <p className="ob-read">{t.read}</p>
      <Wave bars={44} seed={1.7} />
      <p className="ob-rec"><i />{t.recording}<b>1:24</b></p>
    </div>,
    <div key="consent" className="ob-consent">
      <p>{t.consent}</p>
      <ul>{t.consentItems.map((c) => <li key={c}><span>{check}</span>{c}</li>)}</ul>
      <svg className="ob-sign" viewBox="0 0 200 60" fill="none" aria-hidden="true"><path d="M12 42c14-34 26-36 24-14-2 17-12 22-6 8 8-19 20-20 18-6-1 8 8 6 13-2 4-6 9-6 8 1-1 8 8 5 13-3 5-9 12-8 9 1-3 8 6 7 14-1 9-9 14-7 12 0-2 6 8 5 20-3 12-7 26-7 52-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      <span className="ob-btn">{t.signed}</span>
    </div>,
    <div key="test" className="ob-test">
      <video ref={video} src="/cases/criativo-depoimento.mp4" poster="/cases/criativo-depoimento.webp" muted loop playsInline preload="none" />
      <div><span className="ob-btn ob-quiet">{t.adjust}</span><span className="ob-btn">{t.approve}</span></div>
    </div>,
    <ul key="scripts" className="ob-scripts">
      {t.scripts.map((s, i) => (
        <li key={s}>
          <strong>{s}</strong>
          <Wave bars={30} seed={i + 0.6} />
          <span data-done={i < 2 || undefined}>{i < 2 && check}{i < 2 ? t.approved : t.waiting}</span>
        </li>
      ))}
    </ul>,
  ];

  return (
    <div ref={root} className="ob">
      <ol className="ob-steps">
        {t.steps.map((s, i) => (
          <li key={s.name}>
            <button type="button" className="tz-focus-ring" aria-current={i === step ? "step" : undefined} onClick={() => { setAuto(false); setStep(i); }}>
              <strong>{s.name}</strong>
              <span>{s.body}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="ob-phone">
        <Phone>
          <div className="ob-screen" aria-hidden="true">
            <span className="ob-logo"><TzolkinLogo /></span>
            {t.steps.map((s, i) => (
              <div key={s.name} className="ob-page" data-on={i === step || undefined}>
                <p className="ob-count">{t.step(i + 1, t.steps.length)}</p>
                <p className="ob-title">{s.screen}</p>
                {screens[i]}
              </div>
            ))}
            <div className="ob-progress">{t.steps.map((s, i) => <i key={s.name} data-on={i <= step || undefined} />)}</div>
          </div>
        </Phone>
        <p className="ob-note">{t.aiNote}</p>
      </div>
    </div>
  );
}

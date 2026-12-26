"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Phone, type PhoneShot } from "./Devices";

export interface PhoneApp {
  name: string;
  icon: string;
  shot: PhoneShot;
  /** The alert that drops over the open app. Example text, and the page says so. */
  notice: { title: string; text: string };
}

type Phase = "home" | "tap" | "open" | "notice";
const NEXT: Record<Phase, { phase: Phase; after: number }> = {
  home: { phase: "tap", after: 900 },
  tap: { phase: "open", after: 380 },
  open: { phase: "notice", after: 1000 },
  notice: { phase: "home", after: 4200 },
};

/**
 * A phone on its home screen: an icon is tapped, its app opens and an alert drops in, once per app, and it rests on the last one.
 * It only plays while on screen. Tapping an icon or the home bar takes over from there.
 */
export function AppPhone({ apps, sizes, delay = 0 }: { apps: PhoneApp[]; sizes: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [auto, setAuto] = useState(true);
  const [started, setStarted] = useState(false);
  const [{ app, phase }, setStep] = useState<{ app: number; phase: Phase }>({ app: 0, phase: "home" });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAuto(false);
      setStep({ app: 0, phase: "notice" });
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // A tap by the visitor still gets its alert; only the tour from app to app stops.
    const touring = auto && visible && !(phase === "notice" && app === apps.length - 1);
    if (!touring && (auto || phase !== "open")) return;
    const { phase: to, after } = NEXT[phase];
    const timer = setTimeout(() => {
      setStarted(true);
      setStep({ app: phase === "notice" ? app + 1 : app, phase: to });
    }, after + (started ? 0 : delay));
    return () => clearTimeout(timer);
  }, [app, phase, auto, visible, started, delay, apps.length]);

  const go = (next: number, to: Phase) => {
    setAuto(false);
    setStarted(true);
    setStep({ app: next, phase: to });
  };
  const opened = phase === "open" || phase === "notice";

  return (
    <div ref={root} className="ap" data-phase={phase}>
      <Phone>
        <div className="ap-home" inert={opened}>
          <p className="ap-clock" aria-hidden="true">9:41</p>
          <ul>
            {apps.map((a, i) => (
              <li key={a.name}>
                <button type="button" data-hit={i === app || undefined} aria-label={`Abrir ${a.name}`} onClick={() => go(i, "open")}>
                  <span className="ap-icon"><Image src={a.icon} alt="" fill sizes="72px" draggable={false} /></span>
                  <span className="ap-name" aria-hidden="true">{a.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {apps.map((a, i) => (
          <div key={a.name} className="ap-app" data-open={(opened && i === app) || undefined} inert={!(opened && i === app)} style={{ "--ap-x": `${(((apps.length === 1 ? 1 : i) + 0.5) / 3) * 100}%` } as CSSProperties}>
            <div className="dv-status" style={{ background: a.shot.bar }} />
            <div className="ap-shot"><Image src={a.shot.src} alt={a.shot.alt} fill sizes={sizes} draggable={false} className={a.shot.whole ? "dv-whole" : undefined} /></div>
            <div className="ap-notice" data-on={(phase === "notice" && i === app) || undefined}>
              <span className="ap-icon"><Image src={a.icon} alt="" fill sizes="40px" /></span>
              <p><strong>{a.notice.title}</strong>{a.notice.text}</p>
            </div>
            <button type="button" className="ap-bar" aria-label="Voltar para a tela inicial" onClick={() => go(app, "home")} />
          </div>
        ))}
      </Phone>
    </div>
  );
}

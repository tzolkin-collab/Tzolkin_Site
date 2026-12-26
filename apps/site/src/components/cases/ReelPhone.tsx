"use client";

import { useEffect, useRef, useState } from "react";
import { Phone } from "./Devices";

/** A studio video inside a phone. It plays muted while most of it is on screen; a tap pauses or resumes it. */
export function ReelPhone({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      else if (!stopped.current) el.play().catch(() => {});
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <button type="button" className="cs-reel" aria-label={`${playing ? "Pausar" : "Reproduzir"}: ${label}`} onClick={toggle}>
      <Phone>
        <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        {!playing && <svg className="cs-reel-play" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#fff" /><path d="M19 15.5v17l14-8.5z" fill="#111" /></svg>}
      </Phone>
    </button>
  );
}

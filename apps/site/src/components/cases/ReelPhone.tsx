"use client";

import { Phone } from "./Devices";
import { usePlayInView } from "./usePlayInView";

/** A studio video inside a phone. It plays muted while most of it is on screen; a tap pauses or resumes it. */
export function ReelPhone({ src, poster, label, play = "Reproduzir", pause = "Pausar" }: { src: string; poster: string; label: string; play?: string; pause?: string }) {
  const { video, playing, toggle, onPlay, onPause } = usePlayInView();
  return (
    <button type="button" className="cs-reel" aria-label={`${playing ? pause : play}: ${label}`} onClick={toggle}>
      <Phone>
        <video ref={video} src={src} poster={poster} muted loop playsInline preload="none" onPlay={onPlay} onPause={onPause} />
        {!playing && <svg className="cs-reel-play" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#fff" /><path d="M19 15.5v17l14-8.5z" fill="#111" /></svg>}
      </Phone>
    </button>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from "react";

/**
 * A row that scrolls sideways: swipe on touch, drag with the mouse, or the arrows. It never moves by itself.
 * It is a native scroll container, so it also works before the script loads and with the keyboard.
 */
export function Carousel({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 8;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const go = (by: 1 | -1) => {
    const el = track.current;
    const [a, b] = el?.children ?? [];
    if (!el || !a || !b) return;
    const step = (b as HTMLElement).offsetLeft - (a as HTMLElement).offsetLeft;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Small items move a few at a time, wide ones one by one.
    const count = Math.max(1, Math.floor((el.clientWidth * 0.7) / step));
    el.scrollBy({ left: by * step * count, behavior: smooth ? "smooth" : "instant" });
  };

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { on: true, x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    }
    e.currentTarget.scrollLeft = d.left - dx;
  };
  const endDrag = (e: PointerEvent<HTMLUListElement>) => {
    drag.current.on = false;
    delete e.currentTarget.dataset.dragging;
  };
  /** The click that ends a drag must not open the link under the mouse. */
  const onClickCapture = (e: MouseEvent) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div className={`cr ${className}`} role="group" aria-label={label}>
      <ul ref={track} className="cr-track" tabIndex={0} aria-label={label} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag} onClickCapture={onClickCapture} onDragStart={(e) => e.preventDefault()}>
        {children}
      </ul>
      <div className="cr-arrows" hidden={edge.start && edge.end}>
        <button type="button" aria-label="Anterior" disabled={edge.start} onClick={() => go(-1)}>
          <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12 7H2M6 3 2 7l4 4" stroke="currentColor" strokeWidth="1.1" /></svg>
        </button>
        <button type="button" aria-label="Próximo" disabled={edge.end} onClick={() => go(1)}>
          <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.1" /></svg>
        </button>
      </div>
    </div>
  );
}

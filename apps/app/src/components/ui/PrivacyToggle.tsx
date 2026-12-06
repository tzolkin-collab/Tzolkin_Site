"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./Icon";

const EVENT = "tz-private-change";
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const isHidden = () => "private" in document.documentElement.dataset;

/**
 * The bank-app eye: hides every `.tz-money` value on screen.
 * `icon` sits in the phone top bar, `row` in the desktop sidebar; both read the same state.
 */
export function PrivacyToggle({ variant = "icon" }: { variant?: "icon" | "row" }) {
  const hidden = useSyncExternalStore(subscribe, isHidden, () => false);
  const label = hidden ? "Show values" : "Hide values";
  const toggle = () => {
    if (hidden) delete document.documentElement.dataset.private;
    else document.documentElement.dataset.private = "";
    window.dispatchEvent(new Event(EVENT));
  };

  if (variant === "row") {
    return (
      <button
        type="button"
        aria-pressed={hidden}
        onClick={toggle}
        className="tz-focusable flex h-9 w-full items-center gap-3 rounded-[8px] px-2 font-sans text-[length:var(--text-dense)] font-medium text-[var(--ink-muted)] transition-colors duration-[var(--dur-fast)] hover:bg-[var(--panel)] hover:text-[var(--ink)]"
      >
        <Icon name={hidden ? "eyeOff" : "eye"} size={18} />
        {label}
      </button>
    );
  }

  return (
    <button type="button" aria-pressed={hidden} aria-label={label} onClick={toggle} className="tz-focusable grid size-11 place-items-center rounded-full text-[var(--ink)]">
      <Icon name={hidden ? "eyeOff" : "eye"} />
    </button>
  );
}

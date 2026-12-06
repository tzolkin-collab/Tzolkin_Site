"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/** The bank-app eye: hides every `.tz-money` value on screen. */
export function PrivacyToggle() {
  const [hidden, setHidden] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={hidden}
      aria-label={hidden ? "Show values" : "Hide values"}
      onClick={() => {
        const next = !hidden;
        setHidden(next);
        if (next) document.documentElement.dataset.private = "";
        else delete document.documentElement.dataset.private;
      }}
      className="tz-focusable grid size-11 place-items-center rounded-full text-[var(--ink)]"
    >
      <Icon name={hidden ? "eyeOff" : "eye"} />
    </button>
  );
}

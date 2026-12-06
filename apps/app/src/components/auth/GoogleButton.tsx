"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

/** The only way in: Google. `enabled` is false while Supabase is not configured. */
export function GoogleButton({ enabled }: { enabled: boolean }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setBusy(true);
    setFailed(false);
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback`, queryParams: { prompt: "select_account" } },
    });
    if (error) {
      setFailed(true);
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={signIn}
        disabled={!enabled || busy}
        className="tz-focusable mt-10 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[var(--ink)] font-sans text-base font-medium text-[var(--surface-0)] transition-opacity disabled:cursor-not-allowed aria-busy:opacity-70"
        aria-busy={busy}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brands/google.svg" alt="" width={20} height={20} style={{ width: 20, height: 20 }} />
        {busy ? "Opening Google" : "Continue with Google"}
      </button>
      {failed && (
        <p role="alert" className="mt-3 text-center text-[length:var(--text-meta)] text-[var(--negative)]">
          Google sign-in did not open. Try again.
        </p>
      )}
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { TzolkinLogo } from "@tzolkin/ui/TzolkinLogo";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { authConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = { title: "Sign in" };

/**
 * One sign-in for clients and for the Tzolkin team: Google only.
 * The Google account decides where you land (client Home or team console).
 * Without Supabase configured the button is off and the page offers the example-data preview instead.
 */
const errors: Record<string, string> = {
  not_invited: "This Google account has no invitation yet. Ask your Tzolkin contact to invite this e-mail.",
  sign_in_failed: "Sign-in did not complete. Try again.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const message = error ? errors[error] : undefined;

  return (
    <main className="tz-safe-top tz-safe-bottom grid min-h-dvh grid-rows-[1fr_auto] bg-[var(--surface-0)] px-6">
      <div className="mx-auto flex w-full max-w-[22rem] flex-col justify-center py-12">
        <div className="flex items-center gap-3">
          <TzolkinLogo className="h-5 w-auto text-[var(--ink)]" />
          <span className="tz-wordmark text-[12px] text-[var(--ink)]">Tzolkin</span>
        </div>

        <h1 className="mt-12 font-sans text-[2rem] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--ink)]">
          Your creatives,
          <br />
          and what they sold.
        </h1>
        <p className="mt-4 text-base leading-6 text-[var(--ink-muted)]">Sign in with the Google account your Tzolkin team invited.</p>

        <GoogleButton enabled={authConfigured} />
        {message && (
          <p role="alert" className="mt-3 text-center text-[length:var(--text-meta)] leading-5 text-[var(--caution)]">
            {message}
          </p>
        )}

        {!authConfigured && (
          <>
            <p className="mt-3 text-center text-[length:var(--text-meta)] text-[var(--caution)]">Not connected yet. Sign-in goes live with the database.</p>
            <div className="mt-10 border-t border-[var(--panel-border)] pt-6">
              <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Preview with example data</p>
              <div className="mt-3 flex gap-2">
                <Link href="/home" data-variant="secondary" data-size="sm" className="tz-button flex-1">Client app</Link>
                <Link href="/team/clients" data-variant="secondary" data-size="sm" className="tz-button flex-1">Team console</Link>
              </div>
            </div>
          </>
        )}
      </div>

      <p className="pb-6 text-center text-[length:var(--text-meta)] text-[var(--ink-subtle)]">No password to remember. Access is by invitation.</p>
    </main>
  );
}

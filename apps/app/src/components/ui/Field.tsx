import type { InputHTMLAttributes } from "react";

export function Field({ label, hint, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; id: string }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[length:var(--text-ui)] text-[var(--ink-muted)]">
        {label}
      </label>
      <input id={id} className="tz-input" aria-invalid={error ? true : undefined} aria-describedby={hint || error ? `${id}-note` : undefined} {...props} />
      {(error || hint) && (
        <p id={`${id}-note`} className={`text-[length:var(--text-meta)] ${error ? "text-[var(--negative)]" : "text-[var(--ink-subtle)]"}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "./AppShell";

/**
 * Fifth tab on the phone when the area has more than five destinations.
 * Opens a bottom sheet with the rest, so the phone reaches everything the desktop sidebar does.
 */
export function MoreTab({ items, active, signOut }: { items: NavItem[]; active?: string; signOut: boolean }) {
  const [open, setOpen] = useState(false);
  const isActive = items.some((i) => i.key === active);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`tz-focusable flex h-full w-full flex-col items-center justify-center gap-1 font-sans text-[11px] font-medium ${isActive || open ? "text-[var(--ink)]" : "text-[var(--ink-subtle)]"}`}
      >
        <Icon name="more" size={22} />
        More
      </button>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="More">
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/60" />
          <div className="tz-safe-bottom absolute inset-x-0 bottom-0 rounded-t-[var(--radius-surface)] border-t border-[var(--panel-border)] bg-[var(--panel)] px-3 pb-3 pt-2 shadow-[0_-24px_48px_rgb(0_0_0/0.5)]">
            <span className="mx-auto mb-2 block h-1 w-9 rounded-full bg-[var(--surface-3)]" aria-hidden="true" />
            <ul>
              {items.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={item.key === active ? "page" : undefined}
                    className="tz-focusable flex h-14 items-center gap-4 rounded-[12px] px-3 font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]"
                  >
                    <span className="grid size-10 place-items-center rounded-full bg-[var(--panel-raised)]">
                      <Icon name={item.icon} size={20} />
                    </span>
                    {item.label}
                    <Icon name="chevron" size={18} className="ml-auto text-[var(--ink-subtle)]" />
                  </Link>
                </li>
              ))}
            </ul>
            {signOut && (
              <form action="/auth/signout" method="post" className="mt-1 border-t border-[var(--panel-border)] pt-1">
                <button type="submit" className="tz-focusable flex h-14 w-full items-center gap-4 rounded-[12px] px-3 font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink-muted)]">
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--panel-raised)]">
                    <Icon name="signout" size={20} />
                  </span>
                  Sign out
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

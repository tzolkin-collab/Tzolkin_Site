import Link from "next/link";
import type { ReactNode } from "react";
import { TzolkinLogo } from "@tzolkin/ui/TzolkinLogo";

export type NavKey = "overview" | "library" | "orders" | "messages" | "settings";

const nav: { key: NavKey; label: string; href: string }[] = [
  { key: "overview", label: "Overview", href: "#" },
  { key: "library", label: "Library", href: "#" },
  { key: "orders", label: "Orders", href: "#" },
  { key: "messages", label: "Messages", href: "#" },
  { key: "settings", label: "Settings", href: "#" },
];

export interface AppShellProps {
  active?: NavKey;
  brand: { name: string; organization: string };
  unread?: Partial<Record<NavKey, number>>;
  footer?: ReactNode;
  children: ReactNode;
}

/**
 * Desktop (lg+): fixed sidebar, content on the black canvas.
 * Phone: top bar with the brand, text tab bar at the bottom inside the safe area.
 */
export function AppShell({ active, brand, unread = {}, footer, children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-[var(--surface-0)] lg:pl-[var(--app-sidebar)]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-[var(--app-sidebar)] flex-col border-r border-[var(--border)] bg-[var(--surface-0)] lg:flex">
        <div className="flex h-16 items-center gap-3 px-5">
          <TzolkinLogo className="h-4 w-auto text-[var(--ink)]" />
          <span className="tz-wordmark text-[11px] text-[var(--ink)]">Tzolkin</span>
        </div>

        <button type="button" className="tz-focusable tz-row-hover mx-3 flex flex-col items-start rounded-[var(--radius-control)] px-2 py-2 text-left">
          <span className="text-[length:var(--text-ui)] text-[var(--ink)]">{brand.name}</span>
          <span className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{brand.organization}</span>
        </button>

        <nav aria-label="Main" className="mt-6 flex flex-col px-3">
          {nav.map((item) => {
            const isActive = item.key === active;
            const count = unread[item.key];
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`tz-focusable flex h-9 items-center justify-between rounded-[var(--radius-control)] px-2 text-[length:var(--text-ui)] transition-colors duration-[var(--dur-fast)] ${
                  isActive ? "bg-[var(--surface-2)] text-[var(--ink)]" : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
                {count ? <span className="tz-num text-[length:var(--text-meta)] text-[var(--ink)]">{count}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-[var(--border)] px-5 py-4">{footer}</div>
      </aside>

      {/* Phone top bar */}
      <header className="tz-safe-top sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--surface-0)] lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <button type="button" className="tz-focusable flex min-h-11 flex-col items-start justify-center text-left">
            <span className="text-[length:var(--text-ui)] leading-tight text-[var(--ink)]">{brand.name}</span>
            <span className="text-[length:var(--text-meta)] leading-tight text-[var(--ink-subtle)]">{brand.organization}</span>
          </button>
          <TzolkinLogo className="h-4 w-auto text-[var(--ink)]" />
        </div>
      </header>

      <main className="mx-auto w-full max-w-[var(--app-content)] px-4 pb-[calc(var(--app-tabbar)+env(safe-area-inset-bottom)+2rem)] pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-10">
        {children}
      </main>

      {/* Phone tab bar */}
      <nav aria-label="Main" className="tz-safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--surface-0)] lg:hidden">
        <ul className="grid h-[var(--app-tabbar)] grid-cols-5">
          {nav.map((item) => {
            const isActive = item.key === active;
            const count = unread[item.key];
            return (
              <li key={item.key} className="min-w-0">
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`tz-focusable relative flex h-full items-center justify-center text-[length:var(--text-dense)] ${
                    isActive ? "text-[var(--ink)]" : "text-[var(--ink-subtle)]"
                  }`}
                >
                  {isActive && <span aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-[var(--ink)]" />}
                  {item.label}
                  {count ? <span className="tz-num ml-0.5 self-start pt-3 text-[length:var(--text-meta)] leading-none text-[var(--ink)]">{count}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

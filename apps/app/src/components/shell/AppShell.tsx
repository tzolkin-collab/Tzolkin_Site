import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { TzolkinLogo } from "@tzolkin/ui/TzolkinLogo";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PrivacyToggle } from "@/components/ui/PrivacyToggle";
import { MoreTab } from "./MoreTab";

export type NavKey = string;
export interface NavItem {
  key: NavKey;
  label: string;
  href: string;
  icon: IconName;
  /** Desktop sidebar group heading; items sharing it sit together. */
  group?: string;
  /** On the phone this lives under the More tab instead of the tab bar (five tabs at most). */
  more?: boolean;
}

export const clientNav: NavItem[] = [
  { key: "overview", label: "Home", href: "/home", icon: "home" },
  { key: "library", label: "Library", href: "/library", icon: "library" },
  { key: "orders", label: "Orders", href: "/orders", icon: "orders" },
  { key: "messages", label: "Chat", href: "/chat", icon: "chat" },
  { key: "settings", label: "Account", href: "/account", icon: "user" },
];

/** Tzolkin team console. Grouping follows the Kalidash admin sidebar. */
export const teamNav: NavItem[] = [
  { key: "inbox", label: "Inbox", href: "/team/inbox", icon: "inbox" },
  { key: "clients", label: "Clients", href: "/team/clients", icon: "users" },
  { key: "orders", label: "Orders", href: "/team/orders", icon: "orders", group: "Production" },
  { key: "deliveries", label: "Deliveries", href: "/team/deliveries", icon: "publish", group: "Production", more: true },
  { key: "tests", label: "A/B tests", href: "/team/tests", icon: "split", group: "Production", more: true },
  { key: "invoices", label: "Invoices", href: "/team/invoices", icon: "invoice", group: "Billing" },
  { key: "team", label: "Team", href: "/team/members", icon: "gear", group: "Settings" },
];

export interface AppShellProps {
  active?: NavKey;
  brand: { name: string; organization: string };
  unread?: Partial<Record<NavKey, number>>;
  footer?: ReactNode;
  nav?: NavItem[];
  /** Where the account button on the phone goes, and the same label on the desktop sidebar. */
  accountHref?: string;
  children: ReactNode;
}

/**
 * Phone: bank-app chrome — account + eye on top, icon tab bar in the safe area.
 * Desktop (lg+): Linear-style — quiet icon sidebar, content inside one framed surface.
 */
export function AppShell({ active, brand, unread = {}, footer, nav = clientNav, accountHref, children }: AppShellProps) {
  // Phone: five tabs at most. With more destinations, the fifth tab is More and holds the rest.
  const direct = nav.filter((n) => !n.more);
  const overflow = nav.length > 5;
  const tabs = overflow ? direct.slice(0, 4) : direct.slice(0, 5);
  const rest = overflow ? nav.filter((n) => !tabs.includes(n)) : [];
  const isTeam = nav !== clientNav;
  const account = accountHref ?? (isTeam ? "#" : "/account");
  return (
    <div className="min-h-dvh bg-[var(--surface-0)] lg:bg-[#060607] lg:p-2 lg:pl-[var(--app-sidebar)]">
      <aside className="fixed inset-y-0 left-0 hidden w-[var(--app-sidebar)] flex-col px-3 py-4 lg:flex">
        <div className="flex items-center gap-1">
          <Link href={account} className="tz-focusable tz-row-hover flex min-w-0 flex-1 items-center gap-3 rounded-[10px] px-2 py-2 text-left">
            <span className="grid size-8 flex-none place-items-center rounded-[9px] bg-[var(--ink)] text-[var(--surface-0)]">
              <TzolkinLogo className="h-3 w-auto" />
            </span>
            <span className="min-w-0">
              <span className="block truncate font-sans text-[length:var(--text-ui)] font-medium text-[var(--ink)]">{brand.name}</span>
              <span className="block truncate text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{brand.organization}</span>
            </span>
          </Link>
          <button type="button" aria-label="Notifications" className="tz-focusable grid size-9 flex-none place-items-center rounded-[8px] text-[var(--ink-muted)] transition-colors duration-[var(--dur-fast)] hover:bg-[var(--panel)] hover:text-[var(--ink)]">
            <Icon name="bell" size={18} />
          </button>
        </div>

        <nav aria-label="Main" className="mt-5 flex flex-col gap-0.5">
          {nav.map((item, i) => {
            const isActive = item.key === active;
            const count = unread[item.key];
            const heading = item.group && item.group !== nav[i - 1]?.group ? item.group : null;
            return (
              <Fragment key={item.key}>
              {heading && <p className="px-2 pb-1 pt-5 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{heading}</p>}
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`tz-focusable flex h-9 items-center gap-3 rounded-[8px] px-2 font-sans text-[length:var(--text-dense)] font-medium transition-colors duration-[var(--dur-fast)] ${
                  isActive ? "bg-[var(--panel-raised)] text-[var(--ink)]" : "text-[var(--ink-muted)] hover:bg-[var(--panel)] hover:text-[var(--ink)]"
                }`}
              >
                <Icon name={item.icon} size={18} />
                {item.label}
                {count ? (
                  <span className="tz-num ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-[var(--ink)] px-1.5 text-[11px] font-semibold text-[var(--surface-0)]">{count}</span>
                ) : null}
              </Link>
              </Fragment>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-0.5">
          <PrivacyToggle variant="row" />
          {isTeam && (
            <form action="/auth/signout" method="post">
              <button type="submit" className="tz-focusable flex h-9 w-full items-center gap-3 rounded-[8px] px-2 font-sans text-[length:var(--text-dense)] font-medium text-[var(--ink-muted)] transition-colors duration-[var(--dur-fast)] hover:bg-[var(--panel)] hover:text-[var(--ink)]">
                <Icon name="signout" size={18} />
                Sign out
              </button>
            </form>
          )}
          {footer && <p className="px-2 pt-3 text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{footer}</p>}
        </div>
      </aside>

      {/* Phone top bar */}
      <header className="tz-safe-top lg:hidden">
        <div className="flex h-16 items-center justify-between px-5">
          <Link href={account} className="tz-focusable flex min-w-0 items-center gap-3 rounded-[12px] text-left">
            <span className="grid size-10 place-items-center rounded-full bg-[var(--panel-raised)] text-[var(--ink)]">
              <Icon name="user" size={20} />
            </span>
            <span>
              <span className="block font-sans text-[length:var(--text-ui)] font-medium leading-tight text-[var(--ink)]">{brand.name}</span>
              <span className="block text-[length:var(--text-meta)] leading-tight text-[var(--ink-subtle)]">{brand.organization}</span>
            </span>
          </Link>
          <div className="-mr-2 flex items-center">
            <PrivacyToggle />
            <button type="button" aria-label="Notifications" className="tz-focusable grid size-11 place-items-center rounded-full text-[var(--ink)]">
              <Icon name="bell" />
            </button>
          </div>
        </div>
      </header>

      <main className="pb-[calc(var(--app-tabbar)+env(safe-area-inset-bottom)+1.5rem)] lg:min-h-[calc(100dvh-1rem)] lg:rounded-[var(--radius-frame)] lg:border lg:border-[var(--panel-border)] lg:bg-[var(--surface-0)] lg:pb-0">
        {children}
      </main>

      {/* Phone tab bar */}
      <nav aria-label="Main" className="tz-safe-bottom fixed inset-x-0 bottom-0 z-20 border-t border-[var(--panel-border)] bg-[var(--surface-0)] lg:hidden">
        <ul className="grid h-[var(--app-tabbar)] grid-cols-5">
          {tabs.map((item) => {
            const isActive = item.key === active;
            const count = unread[item.key];
            return (
              <li key={item.key} className="min-w-0">
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`tz-focusable flex h-full flex-col items-center justify-center gap-1 font-sans text-[11px] font-medium ${
                    isActive ? "text-[var(--ink)]" : "text-[var(--ink-subtle)]"
                  }`}
                >
                  <span className="relative">
                    <Icon name={item.icon} size={22} fill={isActive ? "currentColor" : "none"} fillOpacity={isActive ? 0.16 : 0} />
                    {count ? (
                      <span className="tz-num absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--ink)] px-1 text-[10px] font-semibold leading-none text-[var(--surface-0)]">{count}</span>
                    ) : null}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
          {rest.length > 0 && (
            <li className="min-w-0">
              <MoreTab items={rest} active={active} signOut={isTeam} />
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

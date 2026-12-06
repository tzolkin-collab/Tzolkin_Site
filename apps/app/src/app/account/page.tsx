import type { Metadata } from "next";
import { Fragment } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { AccountRow, PlatformGroupHeader, type AccountRowProps } from "@/components/ui/AccountRow";
import { Button } from "@/components/ui/Button";
import type { Platform } from "@/components/ui/PlatformKey";
import { accounts } from "@/lib/example-client";

export const metadata: Metadata = { title: "Account" };

const order: Platform[] = ["instagram", "threads", "meta_ads", "google_ads", "tiktok"];
const groups: { platform: Platform; accounts: Omit<AccountRowProps, "platform">[]; comingSoon?: boolean }[] = order.map((platform) => ({
  platform,
  accounts: accounts.filter((a) => a.platform === platform).map(({ name, handle, status, lastSync }) => ({ name, handle, status, lastSync })),
  comingSoon: platform === "tiktok",
}));
const total = groups.reduce((a, g) => a + g.accounts.length, 0);

export default function AccountPage() {
  return (
    <AppShell active="settings" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[760px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <h1 className="tz-page-title">Account</h1>

        <section className="mt-6 flex items-center gap-4 rounded-[var(--radius-surface)] bg-[var(--panel)] p-5">
          <span className="grid size-12 flex-none place-items-center rounded-full bg-[var(--panel-raised)] font-sans text-[1.125rem] font-medium text-[var(--ink)]">M</span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-sans text-[1.0625rem] font-medium text-[var(--ink)]">Marina Duarte</p>
            <p className="truncate text-[length:var(--text-dense)] text-[var(--ink-muted)]">marina@casaaurora.example</p>
            <p className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">Signed in with Google</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="tz-section-title">Connected accounts</h2>
          <p className="mt-1 max-w-[34rem] text-[length:var(--text-dense)] leading-5 text-[var(--ink-muted)]">
            {total} accounts. Results on your Home come from these, read straight from each platform. You can connect more than one account per platform.
          </p>

          {groups.map((g) => (
            <Fragment key={g.platform}>
              <PlatformGroupHeader platform={g.platform} count={g.accounts.length} comingSoon={g.comingSoon} />
              {g.accounts.length > 0 && (
                <div className="tz-ruled border-t border-[var(--panel-border)]">
                  {g.accounts.map((a) => (
                    <AccountRow key={a.handle + a.name} platform={g.platform} showPlatform={false} {...a} />
                  ))}
                </div>
              )}
              {g.comingSoon && <p className="border-t border-[var(--panel-border)] pt-3 text-[length:var(--text-dense)] text-[var(--ink-muted)]">We will tell you here when TikTok accounts can be connected.</p>}
            </Fragment>
          ))}
        </section>

        <form action="/auth/signout" method="post" className="mt-12 border-t border-[var(--panel-border)] pt-6">
          <Button type="submit">Sign out</Button>
        </form>
      </div>
    </AppShell>
  );
}

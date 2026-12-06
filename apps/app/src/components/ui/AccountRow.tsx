import { Button } from "./Button";
import { PlatformKey, type Platform } from "./PlatformKey";
import { StatusPill } from "./StatusPill";

export type AccountStatus = "connected" | "syncing" | "expired" | "error";

export interface AccountRowProps {
  platform: Platform;
  name: string;
  handle: string;
  status: AccountStatus;
  lastSync?: string;
  /** Off when the row already sits under a platform heading. */
  showPlatform?: boolean;
}

const statusView: Record<AccountStatus, { tone: "positive" | "neutral" | "caution" | "negative"; label: string }> = {
  connected: { tone: "positive", label: "Connected" },
  syncing: { tone: "neutral", label: "Syncing" },
  expired: { tone: "caution", label: "Reconnect needed" },
  error: { tone: "negative", label: "Sync failed" },
};

/** One connected account. Lives inside a ruled list (`tz-ruled`), never inside its own card. */
export function AccountRow({ platform, name, handle, status, lastSync, showPlatform = true }: AccountRowProps) {
  const view = statusView[status];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <p className="truncate text-[length:var(--text-ui)] text-[var(--ink)]">{name}</p>
        <p className="truncate text-[length:var(--text-dense)] text-[var(--ink-subtle)]">
          {showPlatform && (
            <>
              <PlatformKey platform={platform} /> ·{" "}
            </>
          )}
          {handle}
        </p>
      </div>
      <div className="col-start-1 row-start-2 flex items-center gap-3 sm:col-start-auto sm:row-start-auto">
        <StatusPill tone={view.tone}>{view.label}</StatusPill>
        {lastSync && <span className="tz-num text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{lastSync}</span>}
      </div>
      <div className="row-span-2 flex justify-end sm:row-span-1">
        {status === "expired" || status === "error" ? (
          <Button size="sm" variant="primary">Reconnect</Button>
        ) : (
          <Button size="sm" variant="quiet">Manage</Button>
        )}
      </div>
    </div>
  );
}

/** Platform header inside Connected accounts: name, count, add action. TikTok uses `comingSoon`. */
export function PlatformGroupHeader({ platform, count, comingSoon = false }: { platform: Platform; count: number; comingSoon?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 pb-2 pt-6">
      <h3 className="text-[length:var(--text-ui)] font-medium text-[var(--ink)]">
        <PlatformKey platform={platform} />
        {!comingSoon && <span className="tz-num ml-2 font-normal text-[var(--ink-subtle)]">{count}</span>}
      </h3>
      {comingSoon ? (
        <StatusPill>Coming soon</StatusPill>
      ) : (
        <Button size="sm" variant="secondary">Add account</Button>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LibraryGrid } from "@/components/library/LibraryGrid";
import { creatives } from "@/lib/example-client";
import { AppShell } from "@/components/shell/AppShell";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Library" };

const items = creatives;

export default function LibraryPage() {
  const unpublished = items.filter((i) => i.liveOn === 0).length;
  return (
    <AppShell active="library" brand={{ name: "Casa Aurora", organization: "Example brand" }} unread={{ messages: 1 }} footer="Example data · phase 0">
      <div className="mx-auto max-w-[1120px] px-5 pb-10 pt-2 lg:px-8 lg:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <div>
            <h1 className="tz-page-title">Library</h1>
            <p className="mt-1 text-[length:var(--text-dense)] text-[var(--ink-muted)]">
              {items.length} creatives · {unpublished} delivered and not published yet
            </p>
          </div>
          <div className="flex gap-2 max-sm:w-full">
            <Link href="/library/publish" data-variant="primary" className="tz-button max-sm:flex-1">
              <Icon name="publish" size={18} /> Publish
            </Link>
            <Link href="/library/test" data-variant="secondary" className="tz-button max-sm:flex-1">
              <Icon name="split" size={18} /> New A/B test
            </Link>
          </div>
        </div>

        <div className="mt-6">
          <LibraryGrid items={items} />
        </div>
      </div>
    </AppShell>
  );
}

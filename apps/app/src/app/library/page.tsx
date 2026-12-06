import type { Metadata } from "next";
import { LibraryGrid, type LibraryItem } from "@/components/library/LibraryGrid";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = { title: "Library" };

/* EXAMPLE DATA. Sample creatives from the Tzolkin site; numbers are illustrative, not API responses. */
const items: LibraryItem[] = [
  { id: "c1", src: "/samples/hero-03.webp", title: "Lot 14, sunrise reveal", kind: "Video", format: "9:16 · 0:21", delivered: "Nov 21", liveOn: 3, tag: "Winner", purchases: 1004, costPerPurchase: 11.08 },
  { id: "c2", src: "/samples/hero-06.webp", title: "Hands-only WhatsApp demo", kind: "Video", format: "9:16 · 0:18", delivered: "Nov 28", liveOn: 2, tag: "In test", purchases: 412, costPerPurchase: 13.1 },
  { id: "c3", src: "/samples/hero-05.webp", title: "“Still debugging at 2am?”", kind: "Video", format: "9:16 · 0:24", delivered: "Nov 28", liveOn: 2, tag: "In test", purchases: 231, costPerPurchase: 14.9 },
  { id: "c4", src: "/samples/hero-04.webp", title: "Tower B, showroom pitch", kind: "Video", format: "9:16 · 0:30", delivered: "Nov 14", liveOn: 1, purchases: 169, costPerPurchase: 16.25 },
  { id: "c5", src: "/samples/hero-photo-01.jpg", title: "Serum dropper, amber", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
  { id: "c6", src: "/samples/hero-photo-02.jpg", title: "Trail shoe, splash", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
  { id: "c7", src: "/samples/hero-photo-07.jpg", title: "Cold brew pour", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
];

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
            <Button variant="primary" className="max-sm:flex-1">
              <Icon name="publish" size={18} /> Publish
            </Button>
            <Button className="max-sm:flex-1">
              <Icon name="split" size={18} /> New A/B test
            </Button>
          </div>
        </div>

        <div className="mt-6">
          <LibraryGrid items={items} />
        </div>
      </div>
    </AppShell>
  );
}

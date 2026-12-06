import type { LibraryItem } from "@/components/library/LibraryGrid";
import type { AccountStatus } from "@/components/ui/AccountRow";
import type { Platform } from "@/components/ui/PlatformKey";

/* EXAMPLE DATA for the client area (Casa Aurora). Handles, ids and numbers are made up. */
export interface ClientAccount {
  id: string;
  platform: Platform;
  name: string;
  handle: string;
  status: AccountStatus;
  lastSync: string;
}

export const accounts: ClientAccount[] = [
  { id: "ig-1", platform: "instagram", name: "Casa Aurora", handle: "@casaaurora", status: "expired", lastSync: "Last synced Dec 3" },
  { id: "ig-2", platform: "instagram", name: "Casa Aurora Outlet", handle: "@casaaurora.outlet", status: "connected", lastSync: "Synced 09:12" },
  { id: "th-1", platform: "threads", name: "Casa Aurora", handle: "@casaaurora", status: "connected", lastSync: "Synced 09:12" },
  { id: "ma-1", platform: "meta_ads", name: "Casa Aurora — US", handle: "act_2048114821", status: "connected", lastSync: "Synced 09:10" },
  { id: "ma-2", platform: "meta_ads", name: "Casa Aurora Outlet", handle: "act_2048117730", status: "connected", lastSync: "Synced 09:10" },
  { id: "ga-1", platform: "google_ads", name: "Casa Aurora Search", handle: "482-155-0937", status: "connected", lastSync: "Synced 08:55" },
];

/** Ad accounts spend money and report purchases; profiles only post. */
export const isAdAccount = (a: ClientAccount) => a.platform === "meta_ads" || a.platform === "google_ads";

export const creatives: LibraryItem[] = [
  { id: "c1", src: "/samples/hero-03.webp", title: "Lot 14, sunrise reveal", kind: "Video", format: "9:16 · 0:21", delivered: "Nov 21", liveOn: 3, tag: "Winner", purchases: 1004, costPerPurchase: 11.08 },
  { id: "c2", src: "/samples/hero-06.webp", title: "Hands-only WhatsApp demo", kind: "Video", format: "9:16 · 0:18", delivered: "Nov 28", liveOn: 2, tag: "In test", purchases: 412, costPerPurchase: 13.1 },
  { id: "c3", src: "/samples/hero-05.webp", title: "“Still debugging at 2am?”", kind: "Video", format: "9:16 · 0:24", delivered: "Nov 28", liveOn: 2, tag: "In test", purchases: 231, costPerPurchase: 14.9 },
  { id: "c4", src: "/samples/hero-04.webp", title: "Tower B, showroom pitch", kind: "Video", format: "9:16 · 0:30", delivered: "Nov 14", liveOn: 1, purchases: 169, costPerPurchase: 16.25 },
  { id: "c5", src: "/samples/hero-photo-01.jpg", title: "Serum dropper, amber", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
  { id: "c6", src: "/samples/hero-photo-02.jpg", title: "Trail shoe, splash", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
  { id: "c7", src: "/samples/hero-photo-07.jpg", title: "Cold brew pour", kind: "Static", format: "4:5", delivered: "Dec 5", liveOn: 0, purchases: null, costPerPurchase: null },
];

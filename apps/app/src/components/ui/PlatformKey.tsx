export type Platform = "instagram" | "threads" | "meta_ads" | "google_ads" | "tiktok";

export const platformName: Record<Platform, string> = {
  instagram: "Instagram",
  threads: "Threads",
  meta_ads: "Meta Ads",
  google_ads: "Google Ads",
  tiktok: "TikTok",
};

/* Real brand marks from svgl.app (see public/brands/SOURCE.md). */
const platformMark: Record<Platform, string> = {
  instagram: "/brands/instagram.svg",
  threads: "/brands/threads.svg",
  meta_ads: "/brands/meta.svg",
  google_ads: "/brands/google.svg",
  tiktok: "/brands/tiktok.svg",
};

/** Platform identity = the platform's own mark, next to its name. */
export function PlatformKey({ platform, showName = true, size = 16 }: { platform: Platform; showName?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={platformMark[platform]} alt="" width={size} height={size} className="shrink-0 object-contain" style={{ width: size, height: size }} />
      {showName ? <span>{platformName[platform]}</span> : <span className="sr-only">{platformName[platform]}</span>}
    </span>
  );
}

/** Larger mark in a soft circle, for account rows (bank-app list style). */
export function PlatformAvatar({ platform }: { platform: Platform }) {
  return (
    <span className="grid size-10 flex-none place-items-center rounded-full bg-[var(--panel-raised)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={platformMark[platform]} alt={platformName[platform]} width={20} height={20} className="object-contain" style={{ width: 20, height: 20 }} />
    </span>
  );
}

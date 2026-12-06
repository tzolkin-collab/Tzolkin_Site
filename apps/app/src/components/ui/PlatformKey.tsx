export type Platform = "instagram" | "threads" | "meta_ads" | "google_ads" | "tiktok";

export const platformName: Record<Platform, string> = {
  instagram: "Instagram",
  threads: "Threads",
  meta_ads: "Meta Ads",
  google_ads: "Google Ads",
  tiktok: "TikTok",
};

const platformColor: Record<Platform, string> = {
  instagram: "var(--platform-instagram)",
  threads: "var(--platform-threads)",
  meta_ads: "var(--platform-meta)",
  google_ads: "var(--platform-google)",
  tiktok: "var(--platform-tiktok)",
};

/** Platform identity = an 8px color key next to the name in type. No logos as decoration. */
export function PlatformKey({ platform, showName = true }: { platform: Platform; showName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden="true" className="size-2 shrink-0" style={{ backgroundColor: platformColor[platform] }} />
      {showName ? <span>{platformName[platform]}</span> : <span className="sr-only">{platformName[platform]}</span>}
    </span>
  );
}

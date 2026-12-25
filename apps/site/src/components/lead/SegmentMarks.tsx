import type { Segment } from "@/lib/lead";

/** Line icons drawn here; brand marks come from public/brand/marks (see SOURCE.md there). */
const paths = {
  house: "M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-5.5h4V20",
  factory: "M3 20V9.5l5.5 3.5V9.5L14 13V4.5h3.5L19 20H3Zm4-3.5h2m3 0h2",
  store: "M4 9.5 5.5 4h13L20 9.5M4 9.5c0 1.4 1.2 2.5 2.7 2.5s2.6-1.1 2.6-2.5c0 1.4 1.2 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1.1 2.5 2.6 2.5S20 10.900 20 9.5M5.500 12v8h13v-8M9.500 20v-4.500h5V20",
  chat: "M4 5h16v11.500H10.500L6 20v-3.500H4zM8.500 9.500h7M8.500 12.500h4.500",
} as const;

function Line({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function Mark({ name }: { name: "meta" | "tiktok" | "shopify" | "youtube" }) {
  // eslint-disable-next-line @next/next/no-img-element -- tiny local SVGs, no optimisation to gain
  return <img src={`/brand/marks/${name}.svg`} alt="" width={20} height={20} decoding="async" />;
}

/** The grey icons that say who a segment is for. Decorative: the row's text already says it. */
export function SegmentMarks({ segment }: { segment: Segment }) {
  return (
    <span className="tz-marks" aria-hidden="true">
      {segment === "online" && (
        <>
          <Mark name="meta" />
          <Mark name="tiktok" />
          <Mark name="shopify" />
        </>
      )}
      {segment === "realestate" && <Line d={paths.house} />}
      {segment === "youtube" && <Mark name="youtube" />}
      {segment === "system" && <Line d={paths.chat} />}
      {segment === "local" && (
        <>
          <Line d={paths.factory} />
          <Line d={paths.store} />
        </>
      )}
    </span>
  );
}

import { ImageResponse } from "next/og";

const SIZES = new Set([192, 512]);

/** PNG icons for the web manifest, drawn from the Tzolkin mark. `?maskable=1` adds the safe-zone padding. */
export async function GET(request: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size: raw } = await params;
  const size = Number(raw);
  if (!SIZES.has(size)) return new Response("Not found", { status: 404 });

  const maskable = new URL(request.url).searchParams.get("maskable") === "1";
  const mark = Math.round(size * (maskable ? 0.5 : 0.66));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#000" }}>
        <svg width={mark} height={(mark * 100) / 136} viewBox="0 0 136 100" fill="none">
          <circle cx="50.7" cy="50" r="44.8" stroke="#fff" strokeWidth="7.4" />
          <circle cx="89.1" cy="50" r="44.7" fill="#fff" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}

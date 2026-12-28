/** A drawn waveform. The heights come from the seed, so the server and the browser draw the same one. */
export function Wave({ bars, seed, className = "" }: { bars: number; seed: number; className?: string }) {
  return (
    <svg className={`sv-wave ${className}`} viewBox={`0 0 ${bars * 4} 40`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => {
        const h = Math.round(4 + 32 * Math.abs(Math.sin(i * 0.9 + seed) * Math.sin(i * 0.23 + seed * 2)));
        return <rect key={i} x={i * 4} y={20 - h / 2} width={2} height={h} rx={1} />;
      })}
    </svg>
  );
}

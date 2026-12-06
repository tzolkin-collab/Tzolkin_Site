/**
 * Every figure says where it came from and when.
 * `stale` turns the stamp into a caution so an old number never passes as fresh.
 */
export function SourceStamp({ source, at, stale = false }: { source: string; at: string; stale?: boolean }) {
  return (
    <p className={`text-[length:var(--text-meta)] leading-4 ${stale ? "text-[var(--caution)]" : "text-[var(--ink-subtle)]"}`}>
      {stale ? "Stale · " : ""}
      {source} · <span className="tz-num">{at}</span>
    </p>
  );
}

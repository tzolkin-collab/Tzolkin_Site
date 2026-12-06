import Image from "next/image";
import type { ReactNode } from "react";

export interface CreativeTileProps {
  src: string;
  title: string;
  meta: string;
  /** Aspect ratio of the asset, e.g. "9/16", "4/5", "1/1" */
  ratio?: string;
  status?: ReactNode;
  stats?: { label: string; value: string }[];
  priority?: boolean;
}

/**
 * The creative is the hero and the only large color on screen.
 * Media + type + a ruled stat line. No frame around the whole tile.
 */
export function CreativeTile({ src, title, meta, ratio = "9/16", status, stats, priority = false }: CreativeTileProps) {
  return (
    <figure className="group flex min-w-0 flex-col gap-3">
      <div className="relative overflow-hidden rounded-[var(--radius-surface)] bg-[var(--surface-2)]" style={{ aspectRatio: ratio }}>
        <Image src={src} alt={title} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover" priority={priority} />
        {status && <div className="absolute left-2 top-2">{status}</div>}
      </div>
      <figcaption className="flex min-w-0 flex-col gap-1">
        <p className="line-clamp-2 text-[length:var(--text-ui)] text-[var(--ink)]">{title}</p>
        <p className="truncate text-[length:var(--text-dense)] text-[var(--ink-subtle)]">{meta}</p>
        {stats && stats.length > 0 && (
          <dl className="mt-1 flex gap-4 border-t border-[var(--border)] pt-2">
            {stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="text-[length:var(--text-meta)] text-[var(--ink-subtle)]">{s.label}</dt>
                <dd className="tz-num text-[length:var(--text-ui)] text-[var(--ink)]">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </figcaption>
    </figure>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SiteCheck } from '@/server/checks/site-check';

export type SiteState = { status: 'idle' } | { status: 'checking' } | { status: 'done'; input: string; result: SiteCheck };

const FRAME_W = 1280;
const FRAME_H = 800;

function useScale() {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / FRAME_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { box, scale };
}

/** Moldura de navegador com o site de verdade dentro, em tamanho de desktop reduzido, sem cliques (é só uma prévia). */
function SiteWindow({ result, dark }: { result: SiteCheck; dark: boolean }) {
  const { box, scale } = useScale();
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className={`overflow-hidden rounded-xl border ${dark ? 'border-white/15 bg-white/[0.04]' : 'border-foreground/15 bg-card'} shadow-[0_24px_60px_-24px_rgba(0,0,0,0.5)]`}>
      <figcaption className={`flex items-center gap-2 border-b px-4 py-2.5 text-xs ${dark ? 'border-white/10 text-white/60' : 'border-foreground/10 text-muted-foreground'}`}>
        <span className="truncate">{result.host}</span>
      </figcaption>
      <div ref={box} className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${FRAME_W} / ${FRAME_H}`, contain: 'layout paint' }}>
        {!loaded && <div className="absolute inset-0 animate-pulse bg-foreground/5" aria-hidden="true" />}
        <iframe
          src={result.url}
          title={`Prévia de ${result.host}`}
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          loading="lazy"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 motion-reduce:transition-none ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})`, pointerEvents: 'none' }}
        />
      </div>
    </figure>
  );
}

function verdict(good: boolean, mid = false) {
  return good ? 'Bom' : mid ? 'Médio' : 'Atenção';
}

function Metrics({ result, dark }: { result: SiteCheck; dark: boolean }) {
  const s = result.speed;
  if (!s) return null;
  const rows: { label: string; value: string; note: string; good: boolean }[] = [
    { label: 'Resposta do servidor', value: `${s.ttfbMs} ms`, note: verdict(s.ttfbMs <= 800, s.ttfbMs <= 1800), good: s.ttfbMs <= 800 },
    { label: 'Página inicial', value: `${s.htmlKb} KB`, note: s.compressed ? 'compactada' : 'sem compactação', good: s.compressed },
    { label: 'Scripts, estilos e imagens', value: `${s.scripts} · ${s.styles} · ${s.images}`, note: 'na página inicial', good: true },
    { label: 'Scripts que travam a abertura', value: s.blockingScripts === 0 ? 'Nenhum' : String(s.blockingScripts), note: verdict(s.blockingScripts === 0, s.blockingScripts <= 2), good: s.blockingScripts === 0 },
    { label: 'Celular', value: s.hasViewport ? 'Adaptado' : 'Sem ajuste', note: verdict(s.hasViewport), good: s.hasViewport },
    { label: 'Conexão', value: s.https ? 'HTTPS' : 'Sem HTTPS', note: verdict(s.https), good: s.https },
  ];
  return (
    <div>
      <dl className={`grid gap-y-4 ${dark ? 'grid-cols-3 gap-x-6' : 'grid-cols-2 gap-x-6'}`}>
        {rows.map((r) => (
          <div key={r.label} className={`border-t pt-3 ${dark ? 'border-white/15' : 'border-foreground/15'}`}>
            <dt className={`text-xs ${dark ? 'text-white/55' : 'text-muted-foreground'}`}>{r.label}</dt>
            <dd className={`mt-1 flex items-baseline gap-2 text-lg font-semibold tabular-nums ${dark ? 'text-white' : 'text-foreground'}`}>
              {r.value}
              <span className={`text-xs font-medium ${r.good ? (dark ? 'text-white/55' : 'text-muted-foreground') : 'text-amber-600 dark:text-amber-400'}`}>{r.note}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className={`mt-4 text-xs leading-relaxed ${dark ? 'text-white/45' : 'text-muted-foreground'}`}>
        Medido pelo nosso servidor, sem abrir um navegador. O LCP exato só sai de um navegador de verdade, então mostramos o que dá para medir daqui.
      </p>
    </div>
  );
}

/** Só vale mostrar prévia e números quando o site abre dentro da janela; sem a janela, os números sozinhos ficam soltos. */
export function canPreview(state: SiteState): boolean {
  return state.status === 'done' && state.result.diagnosis === 'ok' && state.result.embeddable === true;
}

/** Resultado da verificação do site: aviso quando não deu, ou a janela com o site e os números quando deu. */
export function SiteResult({ state, variant }: { state: SiteState; variant: 'inline' | 'panel' }) {
  const dark = variant === 'panel';
  const [shown, setShown] = useState(false);
  const ok = canPreview(state);
  useEffect(() => {
    setShown(ok);
  }, [ok]);

  if (state.status === 'idle') return null;
  if (state.status === 'checking') return null;
  const { result } = state;
  if (!ok) {
    // Silencioso: se o site bloqueou, não respondeu ou deu erro, a pessoa não vê nada. Só avisamos quando ele não existe.
    if (variant === 'panel' || (result.diagnosis !== 'not_found' && result.diagnosis !== 'invalid')) return null;
    return (
      <p role="status" className="text-sm text-red-600 dark:text-red-400">
        {result.message}
      </p>
    );
  }
  return (
    <div
      role="status"
      className={`space-y-6 transition-all duration-700 ease-out motion-reduce:transition-none ${shown ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
    >
      <SiteWindow result={result} dark={dark} />
      <Metrics result={result} dark={dark} />
    </div>
  );
}

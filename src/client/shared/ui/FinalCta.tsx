import Link from 'next/link';
import { RedPlanes } from './RedPlanes';

export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-background px-6 pb-20 pt-4 md:px-12 md:pb-28">
      <div
        className="relative mx-auto max-w-[1520px] overflow-hidden rounded-3xl bg-[#c90000] px-8 py-16 text-white md:px-16 md:py-24"
      >
        <RedPlanes />
        <h2 id="final-cta-title" className="relative max-w-2xl text-5xl font-extrabold leading-[0.98] tracking-[-0.045em] md:text-7xl">
          Conte como você vende hoje.
        </h2>
        <p className="relative mt-5 max-w-xl text-lg md:text-xl">
          A gente mostra por onde começar e diz se ainda não for a hora.
        </p>
        <div className="relative mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/forms"
            className="inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#c90000]"
          >
            Quero organizar minhas vendas
          </Link>
        </div>
      </div>
    </section>
  );
}

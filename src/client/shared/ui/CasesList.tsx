import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/client/shared/data/projects';

/** Mesma área de tinta para toda logo (quadradas e largas pesam igual), com teto para não encostar na borda. */
function logoBox(aspect = 2) {
  const w = Math.min(Math.sqrt(5200 * aspect), 148);
  const h = Math.min(w / aspect, 76);
  return { width: h * aspect, height: h };
}

/** Projetos em lista: a marca identifica, o texto diz o que é e o que a TZOLKIN fez. */
export function CasesList({ projects }: { projects: Project[] }) {
  return (
    <ul className="border-t-2 border-foreground">
      {projects.map((p) => {
        const href = p.website || p.instagram;
        const row = (
          <>
            <span className={`flex h-[68px] w-[104px] shrink-0 sm:h-[104px] sm:w-[180px] items-center justify-center rounded-xl ${p.bright ? 'bg-[#15151a]' : 'bg-white ring-1 ring-inset ring-black/[0.08]'}`}>
              <span className="relative block shrink-0 scale-[0.58] sm:scale-100" style={logoBox(p.logoAspect)}>
                <Image src={p.logo} alt="" fill loading="lazy" sizes="180px" className="object-contain" />
              </span>
            </span>
            <span className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-1 sm:gap-y-2 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center">
              <span className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.035em] md:text-3xl xl:text-4xl">{p.name}</span>
              <span className="leading-relaxed text-muted-foreground md:text-lg">
                {p.category === 'partnership' && <span className="sm:hidden">Parceria. </span>}
                {p.description}
                {p.role && <span className="block text-foreground"><span className="font-semibold">O que fizemos:</span> {p.role}</span>}
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-4 text-muted-foreground sm:flex md:w-40 md:justify-end">
              <span>{p.category === 'partnership' ? 'Parceria, ' : ''}{p.year}</span>
              {href && <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-colors group-hover:text-brand" />}
            </span>
          </>
        );
        const cls = 'group flex items-start gap-4 py-5 sm:items-center sm:py-6 sm:gap-8 md:gap-12';
        return (
          <li key={p.name} className="border-b border-border">
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name}: visitar o site`} className={`${cls} transition-colors hover:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand`}>{row}</a>
            ) : (
              <div className={cls}>{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

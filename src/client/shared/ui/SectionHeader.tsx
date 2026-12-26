import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  /** Continuação do título, um tom abaixo do preto. */
  muted?: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  id?: string;
  /** Título em duas linhas no desktop: a frase principal e, abaixo, a continuação. */
  wide?: boolean;
}

export function SectionHeader({ eyebrow, title, muted, description, align = 'left', id, wide = false }: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <div className={`${wide ? 'max-w-5xl' : 'max-w-3xl'} ${centered ? 'mx-auto text-center' : ''}`}>
         <h2 id={id} className="text-3xl font-semibold tracking-tight text-foreground md:text-5xl md:leading-[1.08]">
        {title}
        {muted && <span className={`text-muted-foreground ${wide ? 'md:block' : ''}`}> {muted}</span>}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>}
    </div>
  );
}

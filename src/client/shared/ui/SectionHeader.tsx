import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  /** Continuação do título, um tom abaixo do preto. */
  muted?: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeader({ eyebrow, title, muted, description, align = 'left', id }: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <div className={`max-w-4xl ${centered ? 'mx-auto text-center' : ''}`}>
         <h2 id={id} className="text-4xl font-extrabold leading-[1.02] tracking-[-0.04em] text-foreground md:text-6xl md:leading-none">
        {title}
        {muted && <span className="text-muted-foreground"> {muted}</span>}
      </h2>
      {description && <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">{description}</p>}
    </div>
  );
}

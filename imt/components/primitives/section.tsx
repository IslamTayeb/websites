import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingLevel = 'h1' | 'h2';

export function Section({
  id,
  index,
  title,
  accent,
  headingLevel,
  divided = false,
  children,
  className,
}: {
  id: string;
  index: string;
  title: string;
  accent: string;
  headingLevel?: SectionHeadingLevel;
  divided?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      // Adjacent section boxes touch; paired 16px paddings create a 32px gap.
      className={cn(
        'py-4',
        divided && 'mt-2 border-t border-dotted border-border pt-6',
        className
      )}
    >
      <SectionHeader
        index={index}
        title={title}
        accent={accent}
        headingLevel={headingLevel}
      />
      {children}
    </section>
  );
}

export function SectionHeader({
  index,
  title,
  accent,
  headingLevel: Heading = 'h2',
}: {
  index: string;
  title: string;
  accent: string;
  headingLevel?: SectionHeadingLevel;
}) {
  return (
    <header className="mb-3 flex flex-col gap-1">
      <div className="grid grid-cols-[var(--rail-gutter)_minmax(0,1fr)] items-baseline">
        <span
          className={cn(
            'inline-block w-[14px] font-mono text-base font-bold',
            accent
          )}
        >
          §{index}
        </span>
        <Heading
          className={cn(
            'font-mono text-base font-bold uppercase tracking-[0.2em]',
            accent
          )}
        >
          {title}
        </Heading>
      </div>
    </header>
  );
}

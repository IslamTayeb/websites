import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingLevel = 'h1' | 'h2';

export function Section({
  id,
  title,
  headingLevel,
  action,
  divided = false,
  children,
  className,
}: {
  id: string;
  title: string;
  headingLevel?: SectionHeadingLevel;
  action?: ReactNode;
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
        divided && 'mt-2 border-t border-border pt-6',
        className
      )}
    >
      <SectionHeader
        title={title}
        headingLevel={headingLevel}
        action={action}
      />
      {children}
    </section>
  );
}

// The label is plain ink, with no mark and no bar, flush with the rail's
// left edge.
export function SectionHeader({
  title,
  headingLevel: Heading = 'h2',
  action,
}: {
  title: string;
  headingLevel?: SectionHeadingLevel;
  action?: ReactNode;
}) {
  return (
    <header className="mb-3 flex flex-col gap-1">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline">
        <Heading className="font-mono text-base font-bold uppercase tracking-[0.1em] text-foreground">
          {title}
        </Heading>
        {action}
      </div>
    </header>
  );
}

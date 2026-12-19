import type { ReactNode } from 'react';
import type { RoybSection } from '@/components/primitives/royb-link';
import { cn } from '@/lib/utils';

type SectionHeadingLevel = 'h1' | 'h2';
type SectionHue = Exclude<RoybSection, 'n'>;

export function Section({
  id,
  index,
  title,
  hue,
  headingLevel,
  action,
  divided = false,
  children,
  className,
}: {
  id: string;
  index: string;
  title: string;
  hue: SectionHue;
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
        divided && 'mt-2 border-t border-dotted border-border pt-6',
        className
      )}
    >
      <SectionHeader
        index={index}
        title={title}
        hue={hue}
        headingLevel={headingLevel}
        action={action}
      />
      {children}
    </section>
  );
}

// The label is ink so it reads on paper and on the dark sheet; the section
// hue is the rule under the title (see .section-title-rule).
export function SectionHeader({
  index,
  title,
  hue,
  headingLevel: Heading = 'h2',
  action,
}: {
  index: string;
  title: string;
  hue: SectionHue;
  headingLevel?: SectionHeadingLevel;
  action?: ReactNode;
}) {
  return (
    <header className="mb-3 flex flex-col gap-1">
      <div className="grid grid-cols-[var(--rail-gutter)_minmax(0,1fr)_auto] items-baseline">
        <span className="inline-block w-[14px] font-mono text-base font-bold text-foreground">
          §{index}
        </span>
        <Heading className="font-mono text-base font-bold uppercase tracking-[0.2em] text-foreground">
          <span
            data-testid="section-title-rule"
            className={cn('section-title-rule', `section-color-${hue}`)}
          >
            {title}
          </span>
        </Heading>
        {action}
      </div>
    </header>
  );
}

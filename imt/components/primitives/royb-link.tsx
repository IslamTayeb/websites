import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type RoybSection = 'r' | 'o' | 'y' | 'b' | 'n';
export type RoybLinkVariant = 'highlight' | 'plain';

export function roybLinkClassName({
  section = 'b',
  variant = 'highlight',
  className,
}: {
  section?: RoybSection;
  variant?: RoybLinkVariant;
  className?: string;
}) {
  return cn(
    variant === 'highlight'
      ? 'royb-link royb-link-highlight'
      : 'royb-link-plain',
    `section-color-${section}`,
    className
  );
}

export function RoybLinkText({
  children,
  className,
  section = 'b',
  variant = 'highlight',
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  className?: string;
  section?: RoybSection;
  variant?: RoybLinkVariant;
}) {
  return (
    <span
      {...props}
      className={roybLinkClassName({ section, variant, className })}
    >
      {children}
    </span>
  );
}

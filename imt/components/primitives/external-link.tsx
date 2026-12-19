import type { AnchorHTMLAttributes, ReactNode } from 'react';
import {
  roybLinkClassName,
  type RoybLinkVariant,
  type RoybSection,
} from '@/components/primitives/royb-link';

export function ExternalLink({
  href,
  children,
  className,
  section = 'b',
  variant = 'highlight',
  ...props
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> & {
  href: string;
  children: ReactNode;
  className?: string;
  section?: RoybSection;
  variant?: RoybLinkVariant;
}) {
  const classes = roybLinkClassName({ section, variant, className });

  if (/^https?:\/\//.test(href)) {
    return (
      <a
        {...props}
        href={href}
        target="_blank"
        rel="noreferrer external"
        className={classes}
      >
        {children}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}

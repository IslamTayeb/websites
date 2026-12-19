import type { ReactNode } from 'react';
import { ExternalLink } from '@/components/primitives/external-link';
import type { RoybSection } from '@/components/primitives/royb-link';
import { cn } from '@/lib/utils';

function ContactIcon({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={cn('size-3', className)}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Two offset squares: square corners to match the site's radius-0 shapes.
function CopyIcon({ className }: { className?: string }) {
  return (
    <ContactIcon className={className}>
      <path d="M9 9h12v12H9z" />
      <path d="M15 5V3H3v12h2" />
    </ContactIcon>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <ContactIcon className={className}>
      <path d="m3 13 6 6L21 6" />
    </ContactIcon>
  );
}

// A link that copies `copy` to the clipboard (see the theme script); without
// JavaScript it follows `href`. The script sets data-copied for two seconds,
// which swaps the copy icon for a check of the same size, so the row never
// changes width.
export function CopyLink({
  href,
  copy,
  children,
  className,
  section = 'b',
  iconTestId,
}: {
  href: string;
  copy: string;
  children: ReactNode;
  className?: string;
  section?: RoybSection;
  iconTestId?: string;
}) {
  return (
    <ExternalLink
      href={href}
      section={section}
      className={cn('group', className)}
      data-copy-text={copy}
    >
      {children}
      <span data-copy-label aria-live="polite" className="sr-only">
        {' '}
        (copy)
      </span>
      {/* Two spaces of link text hold the icon, so the underline and the
          hover bar run under it like the label. */}
      <span data-testid={iconTestId} className="relative whitespace-pre">
        {'\u00a0\u00a0'}
        <CopyIcon className="absolute right-0 top-[calc(50%-6px)] group-data-[copied]:hidden" />
        <CheckIcon className="absolute right-0 top-[calc(50%-6px)] hidden group-data-[copied]:block" />
      </span>
    </ExternalLink>
  );
}

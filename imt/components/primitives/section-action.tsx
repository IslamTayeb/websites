import type { ReactNode } from 'react';
import { ExternalLink } from '@/components/primitives/external-link';
import type { RoybSection } from '@/components/primitives/royb-link';

export function SectionActionLink({
  href,
  section,
  children,
}: {
  href: string;
  section: RoybSection;
  children: ReactNode;
}) {
  return (
    <ExternalLink
      href={href}
      section={section}
      className="font-mono text-sm text-muted-foreground"
    >
      {children}
    </ExternalLink>
  );
}

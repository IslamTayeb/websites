import { Fragment } from 'react';
import { CopyLink } from '@/components/primitives/copy-link';
import { ExternalLink } from '@/components/primitives/external-link';
import { contactLinks } from '@/data/links';
import { lastUpdated } from '@/data/site-metadata';

export function SiteFooter() {
  return (
    <footer
      data-testid="site-footer"
      // 24px rows keep the contact links comfortable to tap.
      className="mt-auto flex min-h-[47px] flex-col justify-center border-t border-border py-2.5 font-mono text-sm leading-6 text-muted-foreground site-desktop:flex-row site-desktop:items-center site-desktop:justify-between site-desktop:gap-4"
    >
      <span data-testid="site-footer-updated" className="whitespace-nowrap">
        Last updated {lastUpdated}
      </span>
      <span
        data-testid="site-footer-contact"
        // Stays on one line where it fits; wraps on the narrowest phones.
        className="site-desktop:whitespace-nowrap"
      >
        {contactLinks.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 ? <span aria-hidden> · </span> : null}
            {link.copy ? (
              <CopyLink
                href={link.href}
                copy={link.copy}
                section="b"
                className="text-muted-foreground"
                iconTestId="site-footer-copy-icon"
              >
                {link.label}
              </CopyLink>
            ) : (
              <ExternalLink
                href={link.href}
                section="b"
                className="text-muted-foreground"
              >
                {link.label}
              </ExternalLink>
            )}
          </Fragment>
        ))}
      </span>
    </footer>
  );
}

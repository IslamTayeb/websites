import { ExternalLink } from '@/components/primitives/external-link';
import { RoybLinkText } from '@/components/primitives/royb-link';
import { cn } from '@/lib/utils';

const inactiveClassName = 'text-[#6B6966]';

function MoonGlyph() {
  return (
    <svg width={15} height={15} viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8.49" cy="8" r="5.82" fill="currentColor" />
      <circle cx="11.61" cy="6.75" r="4.89" fill="var(--background)" />
    </svg>
  );
}

function SparkleGlyph() {
  return (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 1.8 9.7 6.3 14.2 8 9.7 9.7 8 14.2 6.3 9.7 1.8 8 6.3 6.3 8 1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Wordmark({ active }: { active: 'islam' | 'blog' }) {
  return (
    <div
      className="flex items-center gap-4 font-mono text-base"
      aria-label="Site surfaces"
      data-testid="wordmark"
    >
      <ExternalLink
        href="/"
        section="r"
        variant="plain"
        className={cn(
          'royb-link-hover-scope flex items-center gap-2',
          active === 'islam' ? 'text-roy-r' : inactiveClassName
        )}
      >
        <MoonGlyph />
        <RoybLinkText section="r">islam</RoybLinkText>
      </ExternalLink>
      <span aria-hidden className={inactiveClassName}>
        /
      </span>
      <ExternalLink
        href="/blog"
        section="b"
        variant="plain"
        className={cn(
          'royb-link-hover-scope flex items-center gap-2',
          active === 'blog' ? 'text-roy-b' : inactiveClassName
        )}
      >
        <SparkleGlyph />
        <RoybLinkText section="b">blog</RoybLinkText>
      </ExternalLink>
    </div>
  );
}

// The click handler lives in the inline theme script (lib/site-scripts.ts).
function ThemeToggle() {
  return (
    <button
      type="button"
      data-testid="theme-toggle"
      data-theme-toggle
      aria-label="Toggle color scheme"
      className={cn(
        'royb-link-plain section-color-n royb-link-hover-scope font-mono text-base outline-none focus-visible:ring-1 focus-visible:ring-ring',
        inactiveClassName
      )}
    >
      <span className="dark:hidden">
        <RoybLinkText section="n">light</RoybLinkText>
      </span>
      <span className="hidden dark:inline">
        <RoybLinkText section="n">dark</RoybLinkText>
      </span>
    </button>
  );
}

export function SiteHeader({ active }: { active: 'islam' | 'blog' }) {
  // No rule under the header: the ROYB band directly below is the separator.
  return (
    <header data-testid="site-header" className="bg-background py-3">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <Wordmark active={active} />
        <ThemeToggle />
      </div>
    </header>
  );
}

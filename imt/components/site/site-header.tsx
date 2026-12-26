import { ExternalLink } from '@/components/primitives/external-link';
import { RoybLinkText } from '@/components/primitives/royb-link';
import { cn } from '@/lib/utils';

// Muted ink clears 4.5:1 on both the paper and the dark sheet.
const inactiveClassName = 'text-muted-foreground';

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
    <nav
      // Below 360px the full 16px gaps no longer fit beside the theme toggle,
      // so they halve instead of letting the name wrap.
      className="flex items-center gap-2 whitespace-nowrap font-mono text-base min-[360px]:gap-4"
      aria-label="Site"
      data-testid="wordmark"
    >
      <ExternalLink
        href="/"
        section="r"
        variant="plain"
        className={cn(
          'royb-link-hover-scope flex items-center gap-2',
          active === 'islam' ? 'text-roy-r-text' : inactiveClassName
        )}
      >
        <MoonGlyph />
        <RoybLinkText section="r">islam tayeb</RoybLinkText>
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
          active === 'blog' ? 'text-roy-b-text' : inactiveClassName
        )}
      >
        <SparkleGlyph />
        <RoybLinkText section="b">blog</RoybLinkText>
      </ExternalLink>
    </nav>
  );
}

// The click handler lives in the inline theme script (lib/site-scripts.ts).
function ThemeToggle() {
  return (
    <button
      type="button"
      data-testid="theme-toggle"
      data-theme-toggle
      className={cn(
        'royb-link-plain section-color-n royb-link-hover-scope whitespace-nowrap font-mono text-base',
        inactiveClassName
      )}
    >
      {/* The visible word is the current theme; the prefix names the control
          for screen readers without hiding that word from them. */}
      <span className="sr-only">Theme: </span>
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
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 min-[360px]:gap-4">
        <Wordmark active={active} />
        <ThemeToggle />
      </div>
    </header>
  );
}

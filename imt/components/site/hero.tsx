import { contactLinks } from '@/data/links';
import { NEWS_ROW_LIMIT, newsItems } from '@/data/news';
import { Fragment, type ReactNode } from 'react';
import { heroParagraphs, type TextSegment } from '@/data/profile';
import { ExternalLink } from '@/components/primitives/external-link';
import { RailItem, RailList } from '@/components/primitives/rail';
import { SectionHeader } from '@/components/primitives/section';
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

// A tag at block scale: the dotted rule and tint of a Tag around the contact
// links, so the block reads as its own entry instead of a caption.
function ContactDetails() {
  return (
    <div
      data-testid="hero-contact-card"
      // Even 8px padding. The links drop their commas for a 12px gap so two
      // still fit the first line under the portrait.
      className="border border-dotted border-[var(--tag-rule)] bg-[var(--tag-background)] p-2"
    >
      {/* Tag-sized, so it sits under the links in the hierarchy. */}
      <span className="mb-1 block text-[11px] uppercase leading-none tracking-[0.12em] text-muted-foreground">
        Contact
      </span>
      {/* One running list. 24px rows so each link is a comfortable tap
          target. */}
      <ul
        data-testid="hero-contact-details"
        className="flex flex-wrap gap-x-3 leading-6 text-foreground"
      >
        {contactLinks.map((link) => (
          <Fragment key={link.label}>
            <li className="inline-block">
              {link.copy ? (
                // Copies the address (see the theme script); without
                // JavaScript it is a plain mailto link. The script sets
                // data-copied for two seconds, which swaps the copy icon for a
                // check of the same size, so the row never changes width.
                <ExternalLink
                  href={link.href}
                  section="r"
                  className="group text-foreground"
                  data-copy-text={link.copy}
                >
                  {link.label}
                  <span data-copy-label aria-live="polite" className="sr-only">
                    {' '}
                    (copy)
                  </span>
                  {/* Two spaces of link text hold the icon, so the underline
                    and the hover bar run under it like the label. */}
                  <span
                    data-testid="hero-contact-copy-icon"
                    className="relative whitespace-pre"
                  >
                    {'\u00a0\u00a0'}
                    <CopyIcon className="absolute right-0 top-[calc(50%-6px)] group-data-[copied]:hidden" />
                    <CheckIcon className="absolute right-0 top-[calc(50%-6px)] hidden group-data-[copied]:block" />
                  </span>
                </ExternalLink>
              ) : (
                <ExternalLink
                  href={link.href}
                  section="r"
                  className="text-foreground"
                >
                  {link.label}
                </ExternalLink>
              )}
            </li>{' '}
          </Fragment>
        ))}
      </ul>
    </div>
  );
}

function ContactIndex() {
  return (
    <div className="flex flex-col gap-2 font-mono text-sm leading-snug">
      <img
        data-testid="hero-portrait"
        src="/me.webp"
        alt="Portrait of Islam Tayeb"
        width={384}
        height={384}
        // Hidden below the desktop breakpoint; lazy keeps phones from
        // downloading it. Desktop gets it early from the page's preload.
        loading="lazy"
        decoding="async"
        className="hidden aspect-square w-full max-w-48 bg-background object-cover site-desktop:block site-desktop:max-w-none"
      />
      <ContactDetails />
    </div>
  );
}

function HeroSegment({ segment }: { segment: TextSegment }) {
  if (!segment.href) {
    return segment.text;
  }

  return (
    <ExternalLink href={segment.href} section="r" className="text-foreground">
      {segment.text}
    </ExternalLink>
  );
}

function HeroStory() {
  return (
    <div
      data-testid="hero-story"
      className="reading-copy flex flex-col gap-1.5 text-base leading-snug text-foreground"
    >
      {heroParagraphs.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          {paragraph.map((segment, segmentIndex) => (
            <HeroSegment
              key={`${paragraphIndex}-${segmentIndex}`}
              segment={segment}
            />
          ))}
        </p>
      ))}
    </div>
  );
}

function News() {
  // Only the newest few items show; older news falls off the hero.
  const visibleNews = newsItems.slice(0, NEWS_ROW_LIMIT);

  return (
    <RailList testId="hero-news" className="mt-3">
      {visibleNews.map((item, index) => {
        const text = item.segments.map((segment) => segment.text).join('');

        return (
          <RailItem
            key={`${item.date}-${text}`}
            testId="hero-news-row"
            dotClassName="bg-foreground/75"
            titleClassName="reading-copy font-normal leading-snug site-desktop:truncate"
            title={item.segments.map((segment, segmentIndex) => (
              <HeroSegment key={segmentIndex} segment={segment} />
            ))}
            meta={item.date}
            metaBelowOnMobile
            connector={index < visibleNews.length - 1 ? 'solid' : 'none'}
          />
        );
      })}
    </RailList>
  );
}

export function Hero() {
  return (
    <section id="about" data-testid="hero-section" className="pb-4 pt-0">
      <div className="flex w-full flex-col">
        <h1 className="sr-only">Islam Tayeb</h1>
        <SectionHeader index="1" title="About" hue="r" />
        <div
          data-testid="hero-content"
          className="flex flex-col gap-3 site-desktop:grid site-desktop:grid-cols-[30%_minmax(0,1fr)] site-desktop:gap-3"
        >
          <div
            data-testid="hero-contact-column"
            className="hidden min-w-0 site-desktop:block site-desktop:border-r site-desktop:border-dotted site-desktop:border-border site-desktop:pr-3"
          >
            <ContactIndex />
          </div>
          <div
            data-testid="hero-story-column"
            className="min-w-0 site-desktop:self-center"
          >
            <HeroStory />
            <div
              data-testid="hero-contact-mobile"
              className="mt-3 font-mono text-sm leading-snug site-desktop:hidden"
            >
              <ContactDetails />
            </div>
          </div>
        </div>
        <News />
      </div>
    </section>
  );
}

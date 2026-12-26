import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type RailConnector = 'solid' | 'dashed' | 'none';
type RailAccent = 'r' | 'o' | 'y' | 'b';

export function RailList({
  children,
  className,
  testId,
}: {
  children: ReactNode;
  className?: string;
  testId?: string;
}) {
  return (
    <ul data-testid={testId} className={cn('flex w-full flex-col', className)}>
      {children}
    </ul>
  );
}

export function RailItem({
  dotClassName,
  marker,
  markerHeight,
  nextMarkerHeight,
  title,
  meta,
  description,
  descriptionLines,
  wrapDescription = false,
  connector = 'solid',
  connectorClassName,
  hoverAccent,
  footer,
  className,
  titleClassName,
  titleDetail,
  metaLastOnMobile = false,
  state,
  testId,
  connectorTestId = 'rail-connector',
  dotTestId = 'rail-dot',
  titleTestId = 'rail-title',
}: {
  dotClassName: string;
  // Optional mark rendered centered on the dot's position instead of the
  // plain square. It may be wider or taller than the dot and overhangs evenly.
  marker?: ReactNode;
  // Rendered height of `marker` in px. The connector uses it to keep the same
  // 5px of air under the mark that the plain 12px dot gets.
  markerHeight?: number;
  // Rendered height of the next row's mark in px, so the connector also stops
  // 5px above it. Defaults to the plain dot size.
  nextMarkerHeight?: number;
  title: ReactNode;
  meta: ReactNode;
  description?: ReactNode;
  // Additional one-line description rows rendered under `description`,
  // each in its own paragraph so the single-line truncation still applies.
  descriptionLines?: ReactNode[];
  // Let description rows wrap on desktop instead of truncating to one line.
  wrapDescription?: boolean;
  connector?: RailConnector;
  connectorClassName?: string;
  hoverAccent?: RailAccent;
  footer?: ReactNode;
  className?: string;
  titleClassName?: string;
  // Rows under the title that belong to it (publication authors and venue).
  // On phones the date sits between the title and this detail.
  titleDetail?: ReactNode;
  // On phones, put the date on the row's last line (under the footer)
  // instead of directly under the title. For rows whose footer is metadata
  // too, like a post's word count.
  metaLastOnMobile?: boolean;
  state?: 'incoming' | 'present' | 'ended';
  testId?: string;
  connectorTestId?: string;
  dotTestId?: string;
  titleTestId?: string;
}) {
  return (
    <li
      data-testid={testId}
      style={
        {
          '--rail-mark-height':
            marker && markerHeight ? `${markerHeight}px` : undefined,
          '--rail-next-mark-height': nextMarkerHeight
            ? `${nextMarkerHeight}px`
            : undefined,
        } as CSSProperties
      }
      className={cn(
        'relative grid grid-cols-[var(--rail-gutter)_minmax(0,1fr)] pb-2 last:pb-0',
        // The row carries its section color so the marker can take it while
        // the title link is hovered (see .rail-link-hover-accent).
        hoverAccent && `rail-link-hover-accent section-color-${hoverAccent}`,
        className
      )}
    >
      {connector !== 'none' ? (
        <span
          data-testid={connectorTestId}
          className={cn(
            'absolute w-px',
            // The plain dot spans 4px to 16px of the row and the next one
            // starts 4px into the next row. Marks are centered on the same
            // 10px midline, so both 5px gaps follow from the mark heights.
            'top-[calc(15px+var(--rail-mark-height,var(--rail-marker-size))/2)] bottom-[calc(var(--rail-next-mark-height,var(--rail-marker-size))/2-5px)]',
            // A 1px line centered on the 12px box lands on a half pixel and
            // snaps left, so under a mark it starts on the center pixel.
            marker && markerHeight
              ? 'left-[calc(var(--rail-marker-size)/2)]'
              : 'left-[calc(var(--rail-marker-size)/2-0.5px)]',
            connector === 'solid' ? 'bg-border' : 'text-border',
            connectorClassName
          )}
          style={
            connector === 'dashed'
              ? {
                  backgroundImage:
                    'repeating-linear-gradient(to bottom, currentColor 0 4px, transparent 4px 9px)',
                }
              : undefined
          }
        />
      ) : null}
      <span
        data-testid={dotTestId}
        data-rail-hover-target={hoverAccent ? 'true' : undefined}
        data-rail-marker={marker ? 'true' : undefined}
        data-state={state}
        className={cn(
          'relative mt-1 h-[var(--rail-marker-size)] w-[var(--rail-marker-size)] shrink-0',
          marker && 'flex items-center justify-center',
          dotClassName
        )}
      >
        {marker}
      </span>
      <div className="flex w-full min-w-0 flex-col max-site-desktop:[&>p+p]:mt-0.5 site-desktop:gap-0.5">
        {/* Desktop: the date sits in a right column beside the title and its
            detail. Phones: one column, with the date directly under the
            title it dates and the detail after it. */}
        <div
          className={cn(
            'min-w-0 text-left site-desktop:grid site-desktop:grid-cols-[minmax(0,1fr)_auto] site-desktop:items-start site-desktop:gap-x-3 site-desktop:gap-y-0.5',
            // `contents` lets the date reorder past the footer.
            metaLastOnMobile ? 'max-site-desktop:contents' : 'flex flex-col'
          )}
        >
          <span
            data-testid={titleTestId}
            className={cn(
              'block min-w-0 text-base font-semibold leading-tight text-foreground site-desktop:col-start-1 site-desktop:row-start-1',
              titleClassName
            )}
          >
            {title}
          </span>
          <span
            data-testid="rail-meta"
            className={cn(
              'whitespace-nowrap font-mono text-sm leading-tight text-muted-foreground site-desktop:col-start-2 site-desktop:row-start-1 site-desktop:text-right',
              metaLastOnMobile
                ? 'max-site-desktop:order-last max-site-desktop:mt-0.5'
                : 'max-site-desktop:mt-1',
              titleDetail && 'site-desktop:row-span-2'
            )}
          >
            {meta}
          </span>
          {titleDetail ? (
            <div className="min-w-0 site-desktop:col-start-1 site-desktop:row-start-2">
              {titleDetail}
            </div>
          ) : null}
        </div>
        {[description, ...(descriptionLines ?? [])].map((row, index) =>
          row ? (
            <p
              key={index}
              data-rail-description="true"
              data-one-line={wrapDescription ? undefined : 'true'}
              className={cn(
                'reading-copy text-base leading-snug text-foreground',
                !wrapDescription && 'site-desktop:truncate'
              )}
            >
              {row}
            </p>
          ) : null
        )}
        {footer ? (
          <div className={cn(metaLastOnMobile && 'max-site-desktop:mt-0.5')}>
            {footer}
          </div>
        ) : null}
      </div>
    </li>
  );
}

export function RailActionItem({
  children,
  testId,
}: {
  children: ReactNode;
  testId: string;
}) {
  return (
    <li
      data-testid={testId}
      className="relative grid grid-cols-[var(--rail-gutter)_minmax(0,1fr)]"
    >
      <span aria-hidden />
      <div className="flex min-w-0 justify-start">{children}</div>
    </li>
  );
}

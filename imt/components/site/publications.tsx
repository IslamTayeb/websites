import { ExternalLink } from '@/components/primitives/external-link';
import {
  RailActionItem,
  RailItem,
  RailList,
} from '@/components/primitives/rail';
import { RichText } from '@/components/primitives/rich-text';
import { SectionActionLink } from '@/components/primitives/section-action';
import { Section } from '@/components/primitives/section';
import { publications, scholarProfileUrl } from '@/data/publications';

function PublicationAuthors({ authors }: { authors: string }) {
  return (
    <span
      data-testid="publication-authors"
      className="reading-copy text-base font-normal leading-snug text-foreground"
    >
      {authors.split(/(Islam Tayeb)/g).map((part, index) =>
        part === 'Islam Tayeb' ? (
          <span
            key={index}
            data-testid="publication-author-self"
            className="font-semibold italic text-foreground"
          >
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </span>
  );
}

export function Publications() {
  return (
    <Section
      id="publications"
      index="3"
      title="Selected Publications"
      hue="y"
      divided
    >
      <RailList testId="publication-rail">
        {publications.map((publication, index) => (
          <RailItem
            key={publication.title}
            testId="publication-row"
            connectorTestId="publication-connector"
            dotTestId="publication-dot"
            titleTestId="publication-title-wrap"
            dotClassName="bg-foreground/75"
            hoverAccent="y"
            connector={index === publications.length - 1 ? 'dashed' : 'solid'}
            title={
              <span className="flex min-w-0 flex-col gap-0.5 max-site-desktop:block max-site-desktop:[&>*]:block max-site-desktop:[&>*+*]:mt-0.5">
                <span className="block min-w-0">
                  <ExternalLink
                    href={publication.href}
                    section="y"
                    data-rail-hover-source="true"
                    data-testid="publication-title"
                    className="text-base font-semibold leading-tight text-foreground"
                  >
                    <RichText text={publication.title} />
                  </ExternalLink>
                </span>
                <PublicationAuthors authors={publication.authors} />
                <span
                  data-testid="publication-meta-line"
                  className="reading-copy text-base font-normal leading-snug text-muted-foreground"
                >
                  <RichText
                    text={
                      publication.venue
                        ? `${publication.type} / ${publication.venue}`
                        : publication.type
                    }
                  />
                </span>
              </span>
            }
            meta={
              <span data-testid="publication-date">{publication.date}</span>
            }
          />
        ))}
        <RailActionItem testId="publication-action-row">
          <SectionActionLink href={scholarProfileUrl} section="y">
            show more on Scholar...
          </SectionActionLink>
        </RailActionItem>
      </RailList>
    </Section>
  );
}

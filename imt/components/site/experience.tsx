import { Fragment, type ReactNode } from 'react';
import { experienceGroups, type ExperienceGroup } from '@/data/experience';
import { ExternalLink } from '@/components/primitives/external-link';
import {
  OrgMark,
  orgMarkBalancedHeight,
} from '@/components/primitives/org-marks';
import {
  RailActionItem,
  RailItem,
  RailList,
} from '@/components/primitives/rail';
import { RichText } from '@/components/primitives/rich-text';
import {
  roybLinkClassName,
  RoybLinkText,
} from '@/components/primitives/royb-link';
import { Section } from '@/components/primitives/section';
import { cn } from '@/lib/utils';

type Role = ExperienceGroup['roles'][number];
type DescriptionSegment = { text: string; href?: string };

const advisorTextClassName =
  'reading-copy text-base font-normal leading-tight text-muted-foreground';
const advisorHoverClassName =
  'group-hover/experience-title:text-[var(--roy-o-text-on-bar)] group-focus-visible/experience-title:text-[var(--roy-o-text-on-bar)]';

function AdvisorLabel({ role }: { role: Role }) {
  const className = cn(
    advisorTextClassName,
    role.href && advisorHoverClassName
  );

  if (role.piHref && !role.href) {
    return (
      <ExternalLink
        href={role.piHref}
        section="o"
        className={className}
        data-testid="advisor-label"
      >
        {role.piName}
      </ExternalLink>
    );
  }

  return (
    <span className={className} data-testid="advisor-label">
      {role.piName}
    </span>
  );
}

// A co-advised title line. The organization and the first advisor form the
// row's title link, like a single-advisor row; each further advisor is its own
// link after a plain " + ". An affiliation is part of its advisor's link.
function CoAdvisedTitle({
  org,
  advisors,
  railHoverSource,
}: {
  org: string;
  advisors: NonNullable<Role['advisors']>;
  railHoverSource: boolean;
}) {
  const [lead, ...others] = advisors;
  // The affiliation belongs to the advisor's link, so it is underlined with
  // the name.
  const label = (advisor: (typeof advisors)[number]) =>
    advisor.affiliation
      ? `${advisor.name} (${advisor.affiliation})`
      : advisor.name;

  return (
    <span
      data-testid="experience-title-run"
      className="inline whitespace-break-spaces text-foreground"
    >
      <ExternalLink
        href={lead.href}
        section="o"
        data-rail-hover-source={railHoverSource ? 'true' : undefined}
        data-testid="experience-title-link"
        className="group/experience-title whitespace-break-spaces text-foreground"
      >
        {org}{' '}
        <span
          className={cn(advisorTextClassName, advisorHoverClassName)}
          data-testid="advisor-label"
        >
          {label(lead)}
        </span>
      </ExternalLink>
      {others.map((advisor) => (
        <Fragment key={advisor.name}>
          <span className={advisorTextClassName}> + </span>
          <ExternalLink
            href={advisor.href}
            section="o"
            className={advisorTextClassName}
            data-testid="advisor-label"
          >
            {label(advisor)}
          </ExternalLink>
        </Fragment>
      ))}
    </span>
  );
}

function LinkedDescription({
  text,
  links,
}: {
  text: string;
  links?: Role['descLinks'];
}) {
  if (!links?.length) {
    return <RichText text={text} />;
  }

  // Split the text around the first occurrence of each link's text.
  const segments = links.reduce<DescriptionSegment[]>(
    (currentSegments, link) =>
      currentSegments.flatMap((segment) => {
        if (segment.href || !segment.text.includes(link.text)) {
          return [segment];
        }

        const [before, ...afterParts] = segment.text.split(link.text);
        const after = afterParts.join(link.text);

        return [
          ...(before ? [{ text: before }] : []),
          link,
          ...(after ? [{ text: after }] : []),
        ];
      }),
    [{ text }]
  );

  return segments.map((segment, index) =>
    segment.href ? (
      <ExternalLink key={index} href={segment.href} section="o">
        {segment.text}
      </ExternalLink>
    ) : (
      <span key={index}>
        <RichText text={segment.text} />
      </span>
    )
  );
}

function RailGroup({ group }: { group: ExperienceGroup }) {
  const roles = group.roles;
  // Roles past `visibleCount` stay in the page but hidden until the
  // "show more..." checkbox is checked, so the group needs no page script.
  const visibleCount = group.visibleCount ?? roles.length;
  const hasHidden = roles.length > visibleCount;
  const markerHeights = roles.map((role) =>
    orgMarkBalancedHeight(role.orgKey, 12)
  );

  return (
    <RailList className={hasHidden ? 'group/experience-more' : undefined}>
      {roles.map((role, index) => {
        const ended = role.state === 'ended';
        const titleContent: ReactNode = role.piName ? (
          <>
            {role.org} <AdvisorLabel role={role} />
          </>
        ) : (
          role.org
        );
        const isHiddenRole = hasHidden && index >= visibleCount;
        // The last role shown by default trails off dashed toward
        // "show more...", and turns solid once the older roles follow it.
        const isMoreEdge = hasHidden && index === visibleCount - 1;

        return (
          <RailItem
            key={`${role.org}-${role.piName ?? ''}-${role.date}`}
            // Org marks take the dot's colors as text color; present and
            // incoming are both solid orange, ended is the neutral dot color.
            dotClassName={ended ? 'text-foreground/75' : 'text-roy-o'}
            marker={
              <OrgMark
                org={role.orgKey}
                height={markerHeights[index]}
                className="block max-w-none shrink-0"
              />
            }
            markerHeight={markerHeights[index]}
            nextMarkerHeight={markerHeights[index + 1]}
            hoverAccent={ended ? 'o' : undefined}
            state={role.state}
            title={
              role.advisors?.length ? (
                <CoAdvisedTitle
                  org={role.org}
                  advisors={role.advisors}
                  railHoverSource={ended}
                />
              ) : role.href ? (
                <ExternalLink
                  href={role.href}
                  section="o"
                  data-rail-hover-source={ended ? 'true' : undefined}
                  data-testid="experience-title-run"
                  className="group/experience-title whitespace-break-spaces text-foreground"
                >
                  {titleContent}
                </ExternalLink>
              ) : (
                <span
                  data-testid="experience-title-run"
                  className="group/experience-title inline whitespace-break-spaces text-foreground"
                >
                  {titleContent}
                </span>
              )
            }
            meta={role.date}
            description={
              <LinkedDescription text={role.desc} links={role.descLinks} />
            }
            wrapDescription
            descriptionLines={role.descLines?.map((line) => (
              <span key={`${line.label ?? ''}:${line.text}`}>
                {line.label ? (
                  <>
                    <em
                      data-testid="experience-line-label"
                      className="text-muted-foreground"
                    >
                      {line.label}:
                    </em>{' '}
                  </>
                ) : null}
                <LinkedDescription text={line.text} links={line.links} />
              </span>
            ))}
            // The last row trails off dashed, like the publications and
            // writing rails, instead of stopping at its mark.
            connector={index < roles.length - 1 ? 'solid' : 'dashed'}
            connectorClassName={isMoreEdge ? 'experience-more-edge' : undefined}
            className={
              isHiddenRole
                ? 'hidden group-has-[:checked]/experience-more:grid'
                : undefined
            }
          />
        );
      })}
      {hasHidden ? (
        <RailActionItem testId="experience-more-row">
          <label
            data-testid="experience-more-control"
            className={cn(
              roybLinkClassName({ section: 'o' }),
              'cursor-pointer font-mono text-sm text-muted-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-foreground'
            )}
          >
            <input type="checkbox" className="sr-only" />
            <span className="group-has-[:checked]/experience-more:hidden">
              show more...
            </span>
            <span className="hidden group-has-[:checked]/experience-more:inline">
              show less...
            </span>
          </label>
        </RailActionItem>
      ) : null}
    </RailList>
  );
}

// A plus while the group is closed, a minus while it is open. They are text
// in the label's own font, size and grey, so the toggle reads as part of it.
function FilledDisclosureArrow() {
  return (
    <span
      data-testid="experience-group-arrow"
      className="royb-link-hover-icon section-color-o inline-flex h-[var(--rail-marker-size)] w-[var(--rail-marker-size)] items-center justify-center leading-none text-current"
      aria-hidden
    >
      <span className="group-open/experience-group:hidden">+</span>
      {/* An en dash: it draws as a minus in the mono face, and the site's
          font check already knows it. */}
      <span className="hidden group-open/experience-group:inline">–</span>
    </span>
  );
}

// A native <details>, so groups open and close without any page script.
function RailGroupBlock({
  group,
  isLast,
}: {
  group: ExperienceGroup;
  isLast: boolean;
}) {
  const label =
    group.kind === 'open-source'
      ? 'Open Source'
      : group.kind[0].toUpperCase() + group.kind.slice(1);

  return (
    <details
      open={group.open}
      data-testid="experience-group"
      data-group={group.kind}
      className="group/experience-group mb-0.5 flex flex-col last-of-type:mb-0 open:mb-2.5 open:last-of-type:mb-0"
    >
      <summary
        data-testid="experience-group-toggle"
        className={cn(
          'royb-link-hover-scope group/experience-toggle grid w-full list-none grid-cols-[var(--rail-gutter)_max-content_minmax(0,1fr)] items-center text-left font-mono text-sm tracking-normal text-muted-foreground [&::-webkit-details-marker]:hidden',
          isLast ? 'pb-0 group-open/experience-group:pb-2' : 'pb-2'
        )}
      >
        <FilledDisclosureArrow />
        <RoybLinkText
          data-testid="experience-group-label"
          data-group={group.kind}
          className="w-fit justify-self-start"
          section="o"
        >
          <span
            data-testid="experience-group-label-name"
            className="uppercase tracking-[0.1em]"
          >
            {label}
          </span>
        </RoybLinkText>
        {/* Real underlined text, so the dots share the label underline's
              position, thickness, and color. */}
        <span
          aria-hidden
          data-testid="experience-group-leader"
          className="experience-index-leader section-color-o ml-3 select-none overflow-hidden whitespace-pre"
        >
          {'\u00a0'.repeat(100)}
        </span>
      </summary>
      <RailGroup group={group} />
    </details>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience" divided>
      <div className="flex w-full flex-col">
        {experienceGroups.map((group, index) => (
          <RailGroupBlock
            key={group.kind}
            group={group}
            isLast={index === experienceGroups.length - 1}
          />
        ))}
      </div>
    </Section>
  );
}

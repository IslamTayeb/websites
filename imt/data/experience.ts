import type { OrgKey } from '@/components/primitives/org-marks';

type DescriptionLink = {
  text: string;
  href: string;
};

type DescriptionLine = {
  // Italic lead-in rendered before `text`, without its trailing colon.
  label?: string;
  text: string;
  links?: DescriptionLink[];
};

type Advisor = {
  name: string;
  href: string;
  // Shown in parentheses after the name, inside the advisor's link.
  affiliation?: string;
};

type ExperienceRole = {
  org: string;
  orgKey: OrgKey;
  piName?: string;
  piHref?: string;
  // Two or more advisors, each linked on their own name; the organization
  // stays plain text. Use instead of `href` + `piName`.
  advisors?: Advisor[];
  date: string;
  desc: string;
  descLinks?: DescriptionLink[];
  // Extra rows rendered under `desc`, each on its own one-line row.
  descLines?: DescriptionLine[];
  href?: string;
  state: 'present' | 'ended' | 'incoming';
};

export type ExperienceGroup = {
  kind: 'research' | 'engineering' | 'teaching' | 'open-source';
  // Start expanded. Other groups open on click.
  open?: boolean;
  // Show only the newest `visibleCount` roles until "show more..." is
  // checked. Omit to show every role.
  visibleCount?: number;
  roles: ExperienceRole[];
};

export const experienceGroups: ExperienceGroup[] = [
  {
    kind: 'research',
    open: true,
    visibleCount: 1,
    roles: [
      /*
      {
        org: 'Duke University',
        orgKey: 'duke',
        piName: 'Christian Dallago',
        date: 'Incoming Aug 2026',
        href: 'https://machine.learning.bio/',
        state: 'incoming',
        desc: 'GPU acceleration of protein search',
      },
      */
      {
        org: 'LatchBio',
        orgKey: 'latch',
        date: 'Jan 2027 - Present',
        href: 'https://latch.bio/',
        state: 'present',
        desc: 'Making frontier models better at chemistry',
      },
      {
        org: 'Duke University',
        orgKey: 'duke',
        advisors: [
          { name: 'Philip Romero', href: 'https://www.romerolab.org/' },
          {
            name: 'Kevin Yang',
            href: 'https://kevinkyang.org/',
            affiliation: 'Microsoft Research',
          },
        ],
        date: 'Aug 2025 - Present',
        state: 'present',
        desc: 'Extracting data at scale and studying how it affects chemistry foundation models',
        descLines: [
          {
            label: 'Grants',
            text: 'Anthropic AI for Science Program',
            links: [
              {
                text: 'Anthropic AI for Science Program',
                href: 'https://www.anthropic.com/news/ai-for-science-program',
              },
            ],
          },
          {
            label: 'Outputs',
            text: 'AI Scientist Summer Workshop (Poster)',
            links: [
              {
                text: 'AI Scientist Summer Workshop',
                href: 'https://ai-scientist-workshop.github.io/',
              },
            ],
          },
        ],
      },
      {
        org: 'Duke University',
        orgKey: 'duke',
        piName: 'Matthew Lentz',
        date: 'May 2026 - Jul 2026',
        href: 'https://users.cs.duke.edu/~mlentz/',
        state: 'ended',
        desc: 'Does test-driven development help coding agents? (not really)',
      },
      {
        org: 'Duke University',
        orgKey: 'duke',
        piName: 'Navid NaderiAlizadeh',
        date: 'Dec 2024 - Apr 2025',
        href: 'https://sites.duke.edu/navid/',
        state: 'ended',
        desc: 'Continual learning for antibody affinity prediction',
        descLines: [
          {
            label: 'Outputs',
            text: 'Preprint',
            links: [
              {
                text: 'Preprint',
                href: 'https://doi.org/10.5281/zenodo.24711766',
              },
            ],
          },
        ],
      },
      {
        org: 'KFUPM',
        orgKey: 'kfupm',
        piName: 'Mahmoud Abdelnaby',
        date: 'Jul 2022 - Aug 2024',
        href: 'https://scholar.google.com/citations?user=BLMFawMAAAAJ&hl=en',
        state: 'ended',
        desc: 'Polymer property prediction and synthesis for CO₂ capture',
        descLines: [
          {
            label: 'Collabs & Grants',
            text: 'Saudi Aramco',
            links: [
              {
                text: 'Saudi Aramco',
                href: 'https://www.aramco.com/',
              },
            ],
          },
          {
            label: 'Outputs',
            text: '3 publications in top-quartile journals in applied ML, organic synthesis, and a review',
            links: [
              {
                text: 'applied ML',
                href: 'https://doi.org/10.1016/j.jece.2025.119315',
              },
              {
                text: 'organic synthesis',
                href: 'https://doi.org/10.1016/j.jcou.2023.102647',
              },
              {
                text: 'a review',
                href: 'https://doi.org/10.1002/tcr.202400188',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    kind: 'engineering',
    open: true,
    visibleCount: 1,
    roles: [
      {
        org: 'Soff (YC S24; now Westgate Supply)',
        orgKey: 'soff',
        date: 'May 2025 - Aug 2025',
        href: 'https://www.ycombinator.com/companies/westgate',
        state: 'ended',
        desc: 'Agentic sales intelligence for manufacturers, employee #2',
      },
      {
        org: 'Duke Impact Investing Group',
        orgKey: 'diig',
        date: 'Sep 2024 - May 2025',
        href: 'https://dukeimpact.com/',
        state: 'ended',
        desc: 'Non-linear RNA-seq analysis for CRISPR experiments',
        descLines: [
          {
            label: 'Collabs',
            text: 'Life Edit Therapeutics',
            links: [
              {
                text: 'Life Edit Therapeutics',
                href: 'https://lifeeditinc.com/',
              },
            ],
          },
        ],
      },
      {
        org: 'Duke Institute for Health Innovation',
        orgKey: 'dihi',
        date: 'Jun 2024 - Aug 2024',
        href: 'https://dihi.org/',
        state: 'ended',
        desc: 'Automated literature review agents + venous thromboembolism (VTE) detection',
      },
    ],
  },
  {
    kind: 'teaching',
    roles: [
      {
        org: 'Operating Systems',
        orgKey: 'duke',
        piName: 'Matthew Lentz',
        date: 'Aug 2026 - Dec 2026',
        href: 'https://courses.cs.duke.edu/fall26/compsci310/',
        state: 'present',
        desc: 'Leading a discussion section + office hours',
      },
      {
        org: 'Computer Systems',
        orgKey: 'duke',
        piName: 'Matthew Lentz',
        date: 'Jan 2026 - May 2026',
        href: 'https://courses.cs.duke.edu/spring26/compsci210d/',
        state: 'ended',
        desc: 'Led a discussion section + office hours',
      },
      {
        org: 'Organic Chemistry I',
        orgKey: 'duke',
        piName: 'SAGE Tutor',
        href: 'https://arc.duke.edu/peer-education/',
        date: 'Jan 2025 - May 2025',
        state: 'ended',
        desc: 'Led a study group, saw kids quit pre-med as the semester went',
      },
    ],
  },
  {
    kind: 'open-source',
    roles: [
      {
        org: 'Raycast',
        orgKey: 'raycast',
        date: 'Oct 2025 - Present',
        href: 'https://www.raycast.com/islamtayeb/helium',
        state: 'present',
        desc: 'Made Helium extension, browser tab control (2.2K+ downloads)',
        descLinks: [
          {
            text: 'Helium extension',
            href: 'https://github.com/raycast/extensions/tree/main/extensions/helium',
          },
        ],
        descLines: [
          {
            label: 'Contributions',
            text: 'Messages (54K) + Paste as Plain Text (28K)',
            links: [
              {
                text: 'Messages',
                href: 'https://github.com/raycast/extensions/pull/29342',
              },
              {
                text: 'Paste as Plain Text',
                href: 'https://github.com/raycast/extensions/pull/31379',
              },
            ],
          },
        ],
      },
    ],
  },
];

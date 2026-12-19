import { profileLinks } from './links';

export type TextSegment = {
  text: string;
  href?: string;
};

export const profile = {
  name: 'Islam Tayeb',
  location: 'Durham, NC',
  hometown: 'Egypt',
  email: 'islam.moh.islamm@gmail.com',
  // Completes "Islam Tayeb ..." in the link-preview description.
  role: 'does research at LatchBio on making agents as good at science as they are at coding',
};

export const heroParagraphs: TextSegment[][] = [
  [
    { text: 'I do research at ' },
    { text: 'LatchBio', href: profileLinks.latchBio },
    {
      text: ', working on making agents as good at science as they are at coding. I studied CS at ',
    },
    { text: 'Duke University', href: profileLinks.dukeUniversity },
    { text: ', where I was advised by ' },
    { text: 'Philip Romero', href: profileLinks.romeroLab },
    { text: ', ' },
    { text: 'Kevin Yang', href: profileLinks.kevinYang },
    { text: ', ' },
    { text: 'Matthew Lentz', href: profileLinks.matthewLentz },
    { text: ', and ' },
    { text: 'Navid NaderiAlizadeh', href: profileLinks.navidNaderiAlizadeh },
    { text: ". I'm also interested in computer systems and verifiers." },
  ],
  [
    {
      text: 'Before that, I used to do organic chemistry research on porous polymers and ',
    },
    { text: 'published a few papers', href: profileLinks.scholar },
    {
      text: '. Then, I transitioned to software engineering to experience startups and worked at ',
    },
    { text: 'Soff (YC S24)', href: profileLinks.soff },
    { text: ', now ' },
    { text: 'Westgate Supply', href: profileLinks.westgateSupply },
    { text: '.' },
  ],
  [
    {
      text: 'I was born and raised in Egypt, but moved to Taif, Saudi Arabia during high school. I like to play ',
    },
    { text: 'Tetris', href: profileLinks.tetris },
    { text: ' and ' },
    { text: 'Monkeytype', href: profileLinks.monkeytype },
    { text: '.' },
  ],
  [
    { text: 'In high school, I was a graphic designer for an ' },
    { text: 'esports team', href: profileLinks.esports },
    { text: '. I also played ' },
    { text: 'osu!', href: profileLinks.osu },
    { text: ' competitively and designed a ' },
    { text: 'few', href: profileLinks.skinOne },
    { text: ' ' },
    { text: 'skins', href: profileLinks.skinTwo },
    { text: ' (500K+ downloads).' },
  ],
  // The sign-off, on its own line under the blurb.
  [
    { text: '"' },
    { text: 'plz enjoy game', href: profileLinks.enjoyGame },
    { text: '" ~' },
    { text: 'rrtyui', href: profileLinks.rrtyui },
  ],
];

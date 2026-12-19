export type Publication = {
  date: string;
  title: string;
  authors: string;
  venue?: string;
  type: string;
  href: string;
};

export const scholarProfileUrl =
  'https://scholar.google.com/citations?hl=en&user=2ZrlBUcAAAAJ';

export const publications: Publication[] = [
  {
    date: 'Dec 2026',
    title:
      'Does primal-dual continual learning help across antibody design rounds?',
    authors: 'Islam Tayeb, Navid NaderiAlizadeh',
    type: 'Pre-print',
    href: 'https://doi.org/10.5281/zenodo.24711766',
  },
  {
    date: 'Sep 2025',
    title:
      'Machine learning for predicting and optimizing the CO₂ uptake in porous organic polymers',
    authors: 'Hamid Zentou, Ali Tayeb, Islam Tayeb, Mahmoud Abdelnaby',
    venue: 'Journal of Environmental Chemical Engineering',
    type: 'Research Article',
    href: 'https://doi.org/10.1016/j.jece.2025.119315',
  },
  {
    date: 'Jan 2024',
    title:
      'Post-synthetic modification of UiO-66 analogue metal-organic framework as potential solid sorbent for direct air capture',
    authors:
      'Mahmoud Abdelnaby, Islam Tayeb, Ahmed Alloush, Hussain Alyosef, Aljazi Alnoaimi, Mostafa Zeama, Mohammed Mohammed, Sagheer Onaizi',
    venue: 'Journal of CO₂ Utilization',
    type: 'Research Article',
    href: 'https://doi.org/10.1016/j.jcou.2023.102647',
  },
];

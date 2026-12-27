import { contactLinks, profileLinks } from '@/data/links';
import { profile } from '@/data/profile';
import { absoluteSiteUrl, siteMetadata } from '@/data/site-metadata';
import { datetime } from './blog/date';
import type { BlogPost } from './blog/posts';
import { postHref } from './blog/posts';

function socialImageUrlForPost(post: BlogPost) {
  return absoluteSiteUrl(
    post.manifest.socialImage ?? siteMetadata.socialImage.url
  );
}

type SocialImage = typeof siteMetadata.socialImage;

/** Everything the layout renders into <head> for one page. */
export type PageMeta = {
  title: string;
  // No page sets one: link cards would fall back to it.
  description: string | null;
  canonical: string;
  robots?: { index: false; follow: false };
  openGraph: {
    title: string;
    description?: string;
    url: string;
    siteName?: string;
    type: 'website' | 'article';
    publishedTime?: string;
    modifiedTime?: string;
    image: SocialImage;
  };
  twitter: { title: string; description?: string; image: SocialImage };
};

function pageTitle(title?: string) {
  return title ? `${title} | ${siteMetadata.title}` : siteMetadata.title;
}

// Link cards (Discord, iMessage, Slack) show only a title and the moon: the
// name on the homepage, the bare address on the blog index, and no site name
// or description. Chat apps fall back to the plain meta description when the
// card has none, so these pages set none. The bio stays in the Person
// JSON-LD.
const cardHost = new URL(siteMetadata.url).host;

export function buildHomeMetadata(): PageMeta {
  return {
    title: pageTitle(),
    description: null,
    canonical: siteMetadata.url,
    openGraph: {
      title: siteMetadata.title,
      url: siteMetadata.url,
      type: 'website',
      image: siteMetadata.socialImage,
    },
    twitter: {
      title: siteMetadata.title,
      image: siteMetadata.socialImage,
    },
  };
}

export function buildBlogIndexMetadata(): PageMeta {
  const url = absoluteSiteUrl('/blog');
  const cardTitle = `${cardHost}/blog`;

  return {
    title: pageTitle('Blog'),
    description: null,
    canonical: url,
    openGraph: {
      title: cardTitle,
      url,
      type: 'website',
      image: siteMetadata.socialImage,
    },
    twitter: {
      title: cardTitle,
      image: siteMetadata.socialImage,
    },
  };
}

export function buildNotFoundMetadata(): PageMeta {
  return {
    ...buildHomeMetadata(),
    title: pageTitle('Not found'),
    robots: { index: false, follow: false },
  };
}

export function buildPostMetadata(post: BlogPost): PageMeta {
  const canonicalUrl = absoluteSiteUrl(postHref(post));
  const socialImage = {
    ...siteMetadata.socialImage,
    url: socialImageUrlForPost(post),
  };

  return {
    title: pageTitle(post.manifest.title),
    description: null,
    canonical: canonicalUrl,
    openGraph: {
      title: post.manifest.title,
      url: canonicalUrl,
      type: 'article',
      publishedTime: datetime(post.manifest.publishedAt),
      modifiedTime: datetime(post.manifest.updatedAt),
      image: socialImage,
    },
    twitter: {
      title: post.manifest.title,
      image: socialImage,
    },
    robots: post.manifest.listed ? undefined : { index: false, follow: false },
  };
}

export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteMetadata.url,
    image: siteMetadata.portraitUrl,
    description: siteMetadata.description,
    affiliation: {
      '@type': 'CollegeOrUniversity',
      name: 'Duke University',
      url: profileLinks.dukeUniversity,
    },
    sameAs: contactLinks
      .map((link) => link.href)
      .filter((href) => href.startsWith('https://')),
  };
}

export function buildBlogPostingJsonLd(post: BlogPost) {
  const canonicalUrl = absoluteSiteUrl(postHref(post));

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.manifest.title,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    datePublished: datetime(post.manifest.publishedAt),
    dateModified: datetime(post.manifest.updatedAt),
    image: [socialImageUrlForPost(post)],
    author: {
      '@type': 'Person',
      name: siteMetadata.title,
      url: siteMetadata.url,
    },
  };
}

function sitemapUrls(listedPosts: BlogPost[]) {
  return [
    absoluteSiteUrl('/'),
    absoluteSiteUrl('/blog'),
    ...listedPosts.map((post) => absoluteSiteUrl(postHref(post))),
  ];
}

export function buildSitemapXml(listedPosts: BlogPost[]) {
  const postModified = new Map(
    listedPosts.map((post) => [
      absoluteSiteUrl(postHref(post)),
      new Date(post.manifest.updatedAt).toISOString(),
    ])
  );
  const entries = sitemapUrls(listedPosts).map((url) => {
    const lastModified = postModified.get(url);

    return `<url>
<loc>${url}</loc>${lastModified ? `\n<lastmod>${lastModified}</lastmod>` : ''}
</url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;
}

export function buildRobotsTxt() {
  return `User-Agent: *
Allow: /

Sitemap: ${absoluteSiteUrl('/sitemap.xml')}
`;
}

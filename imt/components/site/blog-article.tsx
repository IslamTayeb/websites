import { ExternalLink } from '@/components/primitives/external-link';
import { RoybBand } from '@/components/primitives/royb-band';
import { JsonLd } from '@/components/site/json-ld';
import { profile } from '@/data/profile';
import { formatDate } from '@/lib/blog/date';
import type { BlogPost } from '@/lib/blog/posts';
import { buildBlogPostingJsonLd } from '@/lib/seo';

export function BlogArticle({ post }: { post: BlogPost }) {
  return (
    <>
      {post.manifest.listed ? (
        <JsonLd data={buildBlogPostingJsonLd(post)} />
      ) : null}
      <RoybBand />
      <article data-testid="blog-article" className="pb-3 pt-0">
        <header className="mb-4 flex flex-col gap-1">
          <h1
            data-testid="blog-article-title"
            className="text-3xl font-bold leading-tight tracking-tight text-foreground text-balance site-desktop:text-4xl"
          >
            {post.manifest.title}
          </h1>
          {/* Each item after the first draws its own "·" in a left margin
              the row clips, so a wrapped line never starts or ends on one. */}
          <p data-testid="blog-article-meta" className="overflow-hidden">
            <span className="article-meta-row font-mono text-sm tracking-[0.08em] text-muted-foreground">
              <span>
                <ExternalLink
                  href="/"
                  section="b"
                  data-testid="blog-article-author"
                  className="text-foreground"
                >
                  {profile.name}
                </ExternalLink>
              </span>
              <time dateTime={post.manifest.publishedAt}>
                {formatDate(post.manifest.publishedAt)}
              </time>
              <span data-testid="blog-article-reading-meta">
                {post.readingMeta}
              </span>
            </span>
          </p>
        </header>
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </>
  );
}

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ranked by what is at stake for the author, not by traffic.

- **Primary: evaluators.** People the author sends the link to who are
  deciding something about him: PIs and researchers reading PhD applications,
  and recruiters. They scan the homepage for about a minute.
- **Secondary: blog readers.** People who land directly on a post from X,
  another blog, or a feed, and may never see the homepage.
- **Also served, no special treatment:** friends, peers, and software
  engineers arriving from Twitter. The same pages cover them.

## Product Purpose

`imt.sh` is Islam Tayeb's personal site and blog: one place that states who he
is, what research and work he has done, and what he has written.

A visit succeeds when the visitor:

1. Leaves with a fast, accurate picture of his record (credibility check).
2. Can contact him about research, a role, or a collaboration.

The site is also a home kept for its own sake. It does not need a conversion
goal to justify a page.

## Positioning

A single author's record across an unusual path: organic chemistry research
with published papers, then startup software engineering, then LLM agents for
science. The homepage and the blog share one site, so the writing and the
record vouch for each other.

## Operating Context

- Evaluators usually arrive from a link the author sent (application, email,
  message) and read the homepage on desktop or phone.
- Blog readers arrive on `/blog/<slug>` from social links and feeds (RSS and
  Atom are published).
- Old `apmoverflow.xyz` links redirect to `imt.sh/blog/...`.

## Capabilities and Constraints

- Routes: `/` (about, news, experience, publications, writing preview),
  `/blog`, `/blog/<slug>`, feeds, sitemap, 404.
- Static Astro build from React components in `imt/`. No framework JavaScript
  ships; the only client code is the inline scripts in `lib/site-scripts.ts`.
- Content sources: `imt/data/*.ts` for the homepage, Markdown plus JSON
  manifests in `imt/posts/` for the blog.
- Pageviews are logged privately (Discord webhook, Neon Postgres). There is no
  public analytics or visitor dashboard.
- Engineering and design rules live in `AGENTS.md`; this file does not repeat
  them.
- **Open problem:** contact links exist on the homepage, but visitors
  overlook them. Making contact easy to find is an unmet goal.

## Brand Commitments

- Name: Islam Tayeb. Canonical domain: `imt.sh`. `islamtayeb.dev` is abandoned
  and never referenced.
- Mark: the crescent moon favicon.
- Voice: first person, plain, concrete. Blog voice is "show, don't tell", with
  `imt/posts/one-to-zero.md` as the reference.
- The site stays motionless (no animation or transitions).

## Evidence on Hand

- Bio and links: `imt/data/profile.ts`, `imt/data/links.ts`.
- Experience, publications, news: `imt/data/experience.ts`,
  `imt/data/publications.ts`, `imt/data/news.ts`.
- Posts: `imt/posts/`. Off-site writing: `imt/data/external-writing.ts`.
- Portrait: `imt/public/me.webp`.
- No testimonials, metrics, or press exist. Do not invent any.

## Product Principles

1. Serve the one-minute evaluator first: the record must be scannable and
   accurate before anything else.
2. Density over decoration: every line carries a fact or a link.
3. A post must stand alone for a reader who never sees the homepage.
4. Reaching the author should take no searching.
5. Only true, current facts; nothing inflated.

## Accessibility & Inclusion

WCAG 2.2 AA. The site must also work without JavaScript and without motion.

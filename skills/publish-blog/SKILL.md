---
name: publish-blog
description: Publish a piece of writing to Islam's blog at imt.sh/blog from any directory or machine. Converts a Markdown file, Word .docx, PDF, Google Doc export, Obsidian note, .txt, or pasted text into a blog post in the websites repo, runs the site's checks, commits, pushes to main (which deploys), and confirms the live URL. Use whenever the user says "publish this", "post this to my blog", "put this on imt.sh", "make this a blog entry", "ship this essay", or hands over a document and mentions the blog, even when the current project has nothing to do with the website. Also use to update or unlist a post that is already published.
---

# publish-blog

Turn whatever the user hands over into a post on `https://imt.sh/blog/<slug>` and
deploy it. The site is a static Astro app in the `websites` repo; pushing to
`main` is the deploy. You will usually be running from some unrelated project,
so every path below is inside the websites repo, not the current directory.

## The one rule about the writing

This is a conversion, not an edit. The words are the author's and stay exactly
as given: no tightening, no fixed "awkward" sentences, no added headings,
intros, summaries or transitions. Fix only what the format change broke
(smart-quote mojibake, hard line wraps from a PDF, list markers, heading
levels). If something looks like a real typo, list it in your final report
instead of changing it. The author checks posts against an AI-writing detector
and silent rewording has caused problems before.

## Steps

### 1. Find and sync the repo

```bash
REPO="$(bash "<this skill's directory>/scripts/find-repo.sh")"
```

The default is `~/Documents/GitHub/websites`, the checkout on the author's Mac,
which is where this usually runs. The script uses it when it exists; only when
it does not (a server) does it look in other usual places, then clone to
`~/websites`. Either way it prints the repo path and fast-forwards `main`. It exits non-zero with a reason when the
checkout has uncommitted changes or is not on `main`; stop and tell the user
rather than stashing or switching, since another session may be working there.

Then read `$REPO/AGENTS.md`. It is the source of truth for blog conventions
(kinds, title style, manifest fields) and wins over this file where they
disagree.

### 2. Convert the source to Markdown

| Input | How |
| --- | --- |
| `.md`, Obsidian note | Use as is. Turn `[[wikilinks]]` into plain text or real links, drop YAML frontmatter after reading it for title/date. |
| `.docx`, `.odt`, `.rtf`, `.html` | `pandoc -t gfm --wrap=none --extract-media=<tmpdir> <file>`. No pandoc: `nix run nixpkgs#pandoc -- ...`, else unzip the docx and read `word/document.xml`. |
| `.pdf` | Read it with the Read tool and re-type the structure; rejoin lines the PDF wrapped. |
| Google Doc link | Fetch through a Drive/Docs connector if one is available, else ask for an export. |
| Pasted text | Use as is. |

Shape the Markdown the way existing posts are shaped (skim
`$REPO/imt/posts/on-closing-doors.md` and one longer post):

- No H1 and no title line in the body; the title lives in the manifest.
  Sections start at `##`.
- One paragraph per line, no hard wraps.
- Footnotes as `[^1]`, code in fenced blocks with a language.
- Links to other posts on the blog are local: `/blog/<slug>`.
- Strip pandoc leftovers: `{.underline}` attributes, `\` escapes before
  punctuation, empty spans, tracked-change or comment markup.

### 3. Images

Copy each image to `$REPO/imt/public/static/media/<kebab-name>.<ext>` and
reference it as `/static/media/<name>`. An image with a caption goes on one
line: `![alt text](/static/media/name.webp) *Caption.*` Write a literal alt
text describing what is in the image. Skip decorative images that came along
with a docx (logos, signature lines).

### 4. Pick the metadata

- **title**: the document's own title (H1, docx title, or filename). Keep it;
  do not improve it.
- **slug**: lowercase kebab-case from the title, short. If
  `imt/posts/<slug>.json` already exists and this is the same piece, you are
  updating: replace the `.md`, keep `publishedAt`, set `updatedAt` to now, and
  do not touch `slug`.
- **kind**: `technical` (built-and-measured write-ups), `personal` (the
  author's own story or setup), or `opinion` (argued essays). AGENTS.md has
  the current definitions.
- **listed**: `true`. Use `false` only when the user asks for a draft or an
  unlisted page; the page is still public at its URL.
- **dates**: `publishedAt` and `updatedAt` both now, in UTC, as
  `YYYY-MM-DDTHH:MMZ`, unless the user gives a date.

If the kind or title is a real coin flip, ask one question. Otherwise decide,
and state what you chose in the final report.

Write `imt/posts/<slug>.md` and `imt/posts/<slug>.json`:

```json
{
  "slug": "<slug>",
  "source": "<slug>.md",
  "title": "<Title>",
  "publishedAt": "2026-01-31T15:04Z",
  "updatedAt": "2026-01-31T15:04Z",
  "kind": "opinion",
  "listed": true,
  "allowHtml": false,
  "wrapTables": false,
  "socialImage": "/static/og-moon.png",
  "images": [],
  "videoInserts": []
}
```

Set `allowHtml: true` only when the body needs raw HTML. Unknown fields fail
validation, and there is deliberately no summary or description field.

### 5. Wire it in

From `$REPO/imt`:

1. `npm ci` if `node_modules` is missing.
2. `npm run generate:redirects` to rewrite both `vercel.json` files.
3. `scripts/test-content.ts` lists the expected slugs for each kind, newest
   first. Add the new slug to its kind's list, and update the sentence in
   AGENTS.md that names the current posts of that kind. This is the one place
   a new post needs a code change.

### 6. Run the gates

From `$REPO/imt`, all of these must pass before pushing:

```bash
npm run build && npm run lint && npm run format:check && npm test
```

If `format:check` fails, run `npm run format` and re-run. Then
`npm run test:visual` (needs `npx playwright install chromium` once). If a
visual assertion enumerates posts or counts, update it for the new post. On a
host where Chromium cannot run at all, say so in the report instead of
pretending it ran; the other gates are still required.

Also open the built page (`dist/blog/<slug>/index.html` or `npm start`) and
check the body reads right: no stray pandoc syntax, images resolve, footnotes
link.

A failing gate that your post did not cause is not yours to paper over. Stop
and report it.

### 7. Commit, push, confirm

Invoking this skill is the user's go-ahead to deploy, so do not ask again.

```bash
git add -A imt apmoverflow AGENTS.md
git commit -m "Publish <Title>"
git push origin main
```

Stage only the files this publish touched. If the push is rejected because
`main` moved, `git pull --rebase` and re-run the gates before pushing again.
Never force-push.

Vercel builds on push. Poll `https://imt.sh/blog/<slug>` (every 20s, up to 5
minutes) until it returns 200 and contains the title. If it never does, say so
and point at the Vercel dashboard; do not report success.

### 8. Report

Lead with the live URL. Then: title, slug, kind, listed or not, word count,
which gates ran, and anything you flagged but did not change (possible typos,
dropped images, a conversion you were unsure about).

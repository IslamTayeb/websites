import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { validatePostManifest, type PostManifest } from './manifest';
import { renderMarkdown } from './markdown';

export type BlogPost = {
  manifest: PostManifest;
  html: string;
  readingMeta: string;
};

export const postsRoot = path.resolve(process.cwd(), 'posts');

async function loadPosts(): Promise<BlogPost[]> {
  const manifestFiles = (await readdir(postsRoot))
    .filter((file) => file.endsWith('.json'))
    .sort();

  if (manifestFiles.length === 0) {
    throw new Error(`No post manifests found in ${postsRoot}`);
  }

  const posts = await Promise.all(
    manifestFiles.map(async (file) => {
      const manifestPath = path.join(postsRoot, file);
      const raw = JSON.parse(await readFile(manifestPath, 'utf8')) as unknown;
      const manifest = validatePostManifest(raw, manifestPath);
      const sourceMarkdown = await readFile(
        path.join(postsRoot, manifest.source),
        'utf8'
      );

      return { manifest, ...renderMarkdown(sourceMarkdown, manifest) };
    })
  );

  return posts.sort(
    (a, b) =>
      new Date(b.manifest.publishedAt).getTime() -
      new Date(a.manifest.publishedAt).getTime()
  );
}

let posts: Promise<BlogPost[]> | undefined;

/** Every post, newest first. Rendered once per build. */
export function getAllPosts() {
  return (posts ??= loadPosts());
}

export async function getListedPosts() {
  return (await getAllPosts()).filter((post) => post.manifest.listed);
}

export function postHref(post: Pick<BlogPost, 'manifest'>) {
  return `/blog/${post.manifest.slug}`;
}

// Feed entry IDs stay on the first slug a post shipped with, so a rename
// doesn't resurface the post as new in feed readers. `previousSlugs` lists
// retired slugs oldest first; the old path still redirects to the post.
export function postFeedIdPath(post: Pick<BlogPost, 'manifest'>) {
  return `/blog/${post.manifest.previousSlugs[0] ?? post.manifest.slug}`;
}

import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export function isPostPublished(post: BlogPost, now = new Date()) {
  return !post.data.draft && post.data.pubDate.getTime() <= now.getTime();
}

export async function getPublishedPosts(now = new Date()) {
  const posts = await getCollection("blog", (post) => isPostPublished(post, now));

  return posts.sort((left, right) => right.data.pubDate.getTime() - left.data.pubDate.getTime());
}

export async function getPublishedPost(slug: string, now = new Date()) {
  const post = await getEntry("blog", slug);

  if (!post || !isPostPublished(post, now)) {
    return undefined;
  }

  return post;
}

export function getPostPath(post: BlogPost) {
  return `/blog/${post.id}/`;
}

export function formatPostDate(date: Date) {
  return new Intl.DateTimeFormat("ru-BY", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

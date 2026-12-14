import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export async function getPublishedPosts() {
  const posts = await getCollection("blog", (post) => !post.data.draft);

  return posts.sort((left, right) => right.data.pubDate.getTime() - left.data.pubDate.getTime());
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

import type { APIRoute } from "astro";
import { getPostPath, getPublishedPosts } from "../lib/blog";
import { site } from "../lib/site";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const entries = [
    { path: "/", lastModified: new Date("2026-08-29"), changeFrequency: "monthly", priority: "1.0" },
    { path: "/blog/", lastModified: posts[0]?.data.updatedDate ?? posts[0]?.data.pubDate ?? new Date("2026-08-29"), changeFrequency: "weekly", priority: "0.8" },
    ...posts.map((post) => ({
      path: getPostPath(post),
      lastModified: post.data.updatedDate ?? post.data.pubDate,
      changeFrequency: "monthly",
      priority: "0.7",
    })),
  ];

  const urls = entries
    .map((entry) => {
      const url = new URL(entry.path, site.url).toString();
      return [
        "  <url>",
        `    <loc>${escapeXml(url)}</loc>`,
        `    <lastmod>${entry.lastModified.toISOString().slice(0, 10)}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};

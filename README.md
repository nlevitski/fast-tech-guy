# Компьютерщик — Astro SSR

Astro SSR website for `компьютерщик.бел`, migrated from the neighboring Next.js project. The application uses Astro components without React and stores blog posts as local Markdown files.

## Requirements

- Bun 1.3.9
- Docker and Docker Compose for container deployment

## Commands

```bash
bun install
bun run dev
bun run check
bun run build
bun run start
```

The development and production servers listen on port `3015`. `bun run start` runs the built `@astrojs/node` standalone entry point with Bun.

## Blog publishing workflow

Blog posts live in `src/content/blog/`. To publish an article:

1. Add a `.md` file whose filename will become the URL slug, for example `kak-pochistit-noutbuk.md`.
2. Add valid frontmatter:

   ```yaml
   ---
   title: "Как почистить ноутбук"
   description: "Краткое описание для карточек и поисковых систем."
   pubDate: 2026-08-29
   author: "Михаил"
   tags:
     - Ноутбуки
     - Обслуживание
   draft: false
   ---
   ```

3. Write the article body in Markdown. Images can be referenced from `public`, and inline HTML such as `<kbd>F1</kbd>` is supported for trusted local content.
4. Run `bun run check` and `bun run build`.
5. Restart or redeploy the application so the new content collection is included in the production build.

The homepage automatically shows up to two latest published posts. The blog index, article routes, and sitemap exclude posts with `draft: true` or a future `pubDate`.

Optional cover metadata is supported:

```yaml
cover: "/images/blog/example.webp"
coverAlt: "Описание изображения"
```

`coverAlt` is required whenever `cover` is set. Invalid frontmatter fails content synchronization and the production build with a validation error.

## Docker deployment

Build and start the standalone SSR container:

```bash
docker compose up --build -d
```

The Compose file expects the external Docker network `lignin`, matching the original deployment setup. Create it once if it does not already exist:

```bash
docker network create lignin
```

After adding or changing a Markdown article, rebuild the image and recreate the container:

```bash
docker compose up --build -d
```

## Routes

- `/` — service landing page with the two latest article previews
- `/blog/` — all published articles
- `/blog/[slug]/` — full article
- `/robots.txt` — crawler policy
- `/sitemap.xml` — homepage, blog index, and published articles

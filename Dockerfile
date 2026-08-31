FROM oven/bun:1.3.9-slim AS deps
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

FROM oven/bun:1.3.9-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN bun run build

FROM oven/bun:1.3.9-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3015

COPY package.json bun.lock ./
RUN bun install --production --frozen-lockfile
COPY --from=builder --chown=bun:bun /app/dist ./dist

USER bun
EXPOSE 3015

CMD ["bun", "./dist/server/entry.mjs"]

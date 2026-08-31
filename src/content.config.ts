import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().min(1).default("Михаил"),
      tags: z.array(z.string().min(1)).default([]),
      draft: z.boolean().default(false),
      cover: z.string().min(1).optional(),
      coverAlt: z.string().min(1).optional(),
    })
    .superRefine((data, context) => {
      if (data.cover && !data.coverAlt) {
        context.addIssue({
          code: "custom",
          path: ["coverAlt"],
          message: "coverAlt is required when cover is provided",
        });
      }
    }),
});

export const collections = { blog };

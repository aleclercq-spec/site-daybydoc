import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const legal = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/legal" }),
});

const guides = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tag: z.enum(["Lexique", "Étude de cas", "Guide"]),
    order: z.number(),
    summary: z.string(),
    lead: z.string(),
  }),
});

export const collections = { legal, guides };

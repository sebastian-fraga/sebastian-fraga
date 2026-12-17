import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const projects = defineCollection({
    loader: glob({
        base: "./src/content/projects",
        pattern: "**/*.mdx",
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        accentColor: z.string(),
        links: z.object({
            website: z.string().url().optional(),
            repository: z.string().url().optional(),
        }),
        stats: z.object({
            releaseDate: z.string().optional(),
            users: z.string().optional(),
            languages: z
                .array(
                    z.object({
                        label: z.string(),
                        id: z.string(),
                    }),
                )
                .optional(),
        }),
    }),
});

export const collections = { projects };

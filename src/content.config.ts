import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const projects = defineCollection({
    loader: glob({
        base: "./src/content/projects",
        pattern: "**/*.mdx",
    }),
    schema: z.object({
        id: z.string(),
        title: z.string(),
        description: z.string(),
        accentColor: z.string(),
        links: z.object({
            website: z.string().url().optional(),
            repository: z.string().url().optional(),
        }),
        stack: z.array(z.string()),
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
        screenshots: z
            .array(
                z.object({
                    file: z.string(),
                    label: z.string(),
                }),
            )
            .default([]),
    }),
});

export const collections = { projects };

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const trips = defineCollection({
	loader: glob({ base: './src/content/trips', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		description: z.string().optional(),
		cover: z.string().optional(),
		photos: z
			.array(
				z.object({
					image: z.string(),
					caption: z.string().optional(),
				}),
			)
			.default([]),
	}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
	}),
});

export const collections = { trips, pages };

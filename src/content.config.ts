import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const galleries = defineCollection({
	loader: glob({ base: './src/content/galleries', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		description: z.string().optional(),
		photos: z
			.preprocess(
				(val) => {
					if (!Array.isArray(val)) return [];
					return val.map((item) =>
						typeof item === 'string' ? item : (item as { image: string }).image,
					);
				},
				z.array(z.string()),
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

export const collections = { galleries, pages };

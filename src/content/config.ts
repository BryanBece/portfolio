import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
	type: 'content',
	schema: z.object({
		lang: z.enum(['es', 'en']),
		projectKey: z.string(),
		urlSlug: z.string(),
		order: z.number(),
		title: z.string(),
		excerpt: z.string(),
		client: z.string(),
		period: z.string(),
		role: z.string(),
		stack: z.array(z.string()),
		metrics: z.array(z.string()),
	}),
});

export const collections = {
	projects,
};

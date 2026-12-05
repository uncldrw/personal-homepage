import { defineCollection, defineConfig } from '@content-collections/core';
import { compileMarkdown } from '@content-collections/markdown';
import { z } from 'zod';

const pages = defineCollection({
	name: 'pages',
	directory: 'content/pages',
	include: '*.md',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		content: z.string()
	}),
	transform: async (document, context) => ({
		...document,
		html: await compileMarkdown(context, document),
		slug: document._meta.path
	})
});

const sections = defineCollection({
	name: 'sections',
	directory: 'content/sections',
	include: '*.md',
	schema: z.object({
		id: z.string(),
		order: z.number(),
		title: z.string(),
		subtitle: z.string().optional(),
		tone: z.enum(['default', 'alt', 'primary']).optional(),
		cta: z.object({ label: z.string(), href: z.string() }).optional(),
		content: z.string()
	}),
	transform: async (document, context) => ({
		...document,
		html: await compileMarkdown(context, document)
	})
});

export default defineConfig({
	content: [pages, sections]
});

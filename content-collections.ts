import { defineCollection, defineConfig } from '@content-collections/core';
import { compileMarkdown } from '@content-collections/markdown';
import { z } from 'zod';
import { rehypeConsentEmbeds } from './vite/rehype-consent-embeds.ts';

const markdownOptions = { allowDangerousHtml: true, rehypePlugins: [rehypeConsentEmbeds] };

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
		html: await compileMarkdown(context, document, markdownOptions),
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
		block: z.enum(['projects']).optional(),
		limit: z.number().int().positive().optional(),
		cta: z.object({ label: z.string(), href: z.string() }).optional(),
		content: z.string()
	}),
	transform: async (document, context) => ({
		...document,
		html: await compileMarkdown(context, document, markdownOptions)
	})
});

const projects = defineCollection({
	name: 'projects',
	directory: 'content/projects',
	include: '*.md',
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		client: z.string().optional(),
		year: z.number().int().optional(),
		role: z.string().optional(),
		tags: z.array(z.string()).default([]),
		cover: z.string().optional(),
		coverAlt: z.string().optional(),
		url: z.url().optional(),
		featured: z.boolean().default(false),
		order: z.number().default(100),
		draft: z.boolean().default(false),
		content: z.string()
	}),
	transform: async (document, context) => ({
		...document,
		html: await compileMarkdown(context, document, markdownOptions),
		slug: document._meta.path
	})
});

export default defineConfig({
	content: [pages, sections, projects]
});

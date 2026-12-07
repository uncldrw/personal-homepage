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
		block: z.enum(['projects', 'pricing', 'faq']).optional(),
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

const plans = defineCollection({
	name: 'plans',
	directory: 'content/plans',
	include: '*.md',
	schema: z.object({
		name: z.string(),
		description: z.string(),
		/** Preis pro Monat bei monatlicher Zahlung, in Euro. */
		priceMonthly: z.number().nonnegative(),
		/** Preis pro Jahr bei jährlicher Zahlung, in Euro. */
		priceYearly: z.number().nonnegative(),
		features: z.array(z.string()).default([]),
		highlighted: z.boolean().default(false),
		badge: z.string().optional(),
		cta: z.object({ label: z.string(), href: z.string() }).optional(),
		order: z.number().default(100),
		content: z.string()
	})
});

const faqs = defineCollection({
	name: 'faqs',
	directory: 'content/faqs',
	include: '*.md',
	schema: z.object({
		question: z.string(),
		order: z.number().default(100),
		/** Zusätzlicher Baustein unter der Antwort, z. B. eine Auswahl an Referenzen. */
		block: z.enum(['projects']).optional(),
		limit: z.number().int().positive().optional(),
		content: z.string()
	}),
	transform: async (document, context) => ({
		...document,
		html: await compileMarkdown(context, document, markdownOptions),
		slug: document._meta.path
	})
});

export default defineConfig({
	content: [pages, sections, projects, plans, faqs]
});

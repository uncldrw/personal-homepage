import { z } from 'zod';
import type { ServiceDefinition } from '../consent/registry.ts';

const link = z.object({ label: z.string().min(1), href: z.string().min(1) });

const address = z.object({
	street: z.string().min(1),
	postalCode: z.string().min(1),
	city: z.string().min(1),
	country: z.string().default('Deutschland')
});

const category = z.enum(['essential', 'functional', 'statistics', 'marketing']);

const assets = z.object({
	stylesheets: z.array(z.url()).optional(),
	scripts: z.array(z.url()).optional(),
	preconnect: z.array(z.url()).optional()
});

const provider = z.object({
	name: z.string().min(1),
	address: z.string().min(1),
	privacyUrl: z.url()
});

const service = z.object({
	id: z.string().min(1),
	name: z.string().min(1),
	category,
	requiresConsent: z.boolean(),
	provider,
	purpose: z.string().min(1),
	data: z.string().min(1),
	legalBasis: z.string().min(1),
	cookies: z.string().optional(),
	thirdCountry: z.string().optional(),
	components: z.array(z.string()).optional(),
	embeds: z.array(z.string()).optional(),
	assets: assets.optional()
}) satisfies z.ZodType<ServiceDefinition>;

const serviceOverride = service
	.omit({ id: true })
	.extend({ provider: provider.partial() })
	.partial();

const categoryLabel = z.object({ label: z.string(), description: z.string() });

export const siteSchema = z.object({
	name: z.string().min(1),
	description: z.string().min(1),
	url: z.url(),
	locale: z.string().default('de-DE'),
	email: z.email(),
	/** Text-Logo im Header; ohne Angabe wird `name` verwendet. */
	logo: z.string().min(1).optional(),
	/** Hervorgehobener Link im Header neben dem Menü-Button. */
	headerCta: link.optional(),
	nav: z.array(link),
	footerLinks: z.array(link),
	owner: z.object({
		name: z.string().min(1),
		company: z.string().optional(),
		address,
		email: z.email(),
		phone: z.string().optional(),
		vatId: z.string().optional(),
		registry: z.string().optional()
	}),
	legal: z.object({
		draft: z.boolean().default(true),
		editorial: z.object({ name: z.string().min(1), address: address.optional() }).optional(),
		consumerDisputeNote: z
			.string()
			.default(
				'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'
			),
		supervisoryAuthority: z.object({ name: z.string(), url: z.url() }).optional(),
		lastUpdated: z.string().optional()
	}),
	services: z.object({
		always: z.array(z.string()).default([]),
		enabled: z.array(z.string()).default([]),
		disabled: z.array(z.string()).default([]),
		custom: z.array(service).default([]),
		overrides: z.record(z.string(), serviceOverride).default({})
	}),
	consent: z.object({
		revision: z.number().int().nonnegative().default(1),
		storageKey: z.string().default('consent'),
		banner: z.enum(['bar', 'modal']).default('bar'),
		categories: z.partialRecord(category, categoryLabel.partial()).default({})
	}),
	fonts: z
		.object({
			adobe: z
				.object({ kitId: z.string().min(1), requiresConsent: z.boolean().default(true) })
				.optional()
		})
		.default({}),
	projects: z
		.object({
			title: z.string().min(1).default('Referenzen'),
			description: z.string().min(1).default('Ausgewählte Projekte und Arbeiten.'),
			intro: z.string().optional()
		})
		.prefault({}),
	features: z.object({
		contactForm: z.boolean().default(true)
	})
});

export type SiteInput = z.input<typeof siteSchema>;
export type SiteConfig = z.output<typeof siteSchema>;
export type NavLink = z.infer<typeof link>;
export type ServiceOverride = z.output<typeof serviceOverride>;

export function defineSite(input: SiteInput): SiteConfig {
	const result = siteSchema.safeParse(input);
	if (!result.success) {
		throw new Error(`Ungültige Site-Konfiguration:\n${z.prettifyError(result.error)}`);
	}
	return result.data;
}

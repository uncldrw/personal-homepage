import { z } from 'zod';

const link = z.object({ label: z.string().min(1), href: z.string().min(1) });

const address = z.object({
	street: z.string().min(1),
	postalCode: z.string().min(1),
	city: z.string().min(1),
	country: z.string().default('Deutschland')
});

export const siteSchema = z.object({
	name: z.string().min(1),
	description: z.string().min(1),
	url: z.url(),
	locale: z.string().default('de-DE'),
	email: z.email(),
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
		disabled: z.array(z.string()).default([])
	}),
	consent: z.object({
		revision: z.number().int().nonnegative().default(1),
		storageKey: z.string().default('consent')
	}),
	features: z.object({
		contactForm: z.boolean().default(true)
	})
});

export type SiteInput = z.input<typeof siteSchema>;
export type SiteConfig = z.output<typeof siteSchema>;
export type NavLink = z.infer<typeof link>;

export function defineSite(input: SiteInput): SiteConfig {
	const result = siteSchema.safeParse(input);
	if (!result.success) {
		throw new Error(`Ungültige Site-Konfiguration:\n${z.prettifyError(result.error)}`);
	}
	return result.data;
}

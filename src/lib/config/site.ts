import { defineSite } from './schema.ts';

export type { NavLink, SiteConfig } from './schema.ts';

export const site = defineSite({
	name: 'Max Mustermann',
	description: 'Persönliche Homepage von Max Mustermann – Webentwicklung, Projekte und Kontakt.',
	url: 'https://example.com',
	email: 'hallo@example.com',
	logo: 'vonjay.',
	headerCta: { label: 'Mehr erfahren', href: '/#about' },
	nav: [
		{ label: 'Start', href: '/' },
		{ label: 'Über mich', href: '/ueber-mich' },
		{ label: 'Leistungen', href: '/leistungen' },
		{ label: 'Referenzen', href: '/referenzen' },
		{ label: 'Kontakt', href: '/kontakt' }
	],
	footerLinks: [
		{ label: 'Impressum', href: '/impressum' },
		{ label: 'Datenschutz', href: '/datenschutz' },
		{ label: 'Kontakt', href: '/kontakt' }
	],
	owner: {
		name: 'Max Mustermann',
		address: { street: 'Musterstraße 1', postalCode: '12345', city: 'Musterstadt' },
		email: 'hallo@example.com'
	},
	legal: {
		draft: true
	},
	services: {
		always: ['vercel', 'resend'],
		enabled: [],
		disabled: []
	},
	consent: {
		banner: 'bar'
	},
	fonts: {
		adobe: { kitId: 'kdy6rrp', requiresConsent: true }
	},
	projects: {
		title: 'Referenzen',
		description: 'Projekte von Max Mustermann – Websites, Shops und Web-Anwendungen.',
		intro:
			'Eine Auswahl an Websites und Anwendungen, die ich für Vereine, Selbstständige und kleine Unternehmen umgesetzt habe.'
	},
	features: {
		contactForm: true
	}
});

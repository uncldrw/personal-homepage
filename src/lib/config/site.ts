import { defineSite } from './schema.ts';

export type { NavLink, SiteConfig } from './schema.ts';

export const site = defineSite({
	name: 'Max Mustermann',
	description: 'Persönliche Homepage von Max Mustermann – Webentwicklung, Projekte und Kontakt.',
	url: 'https://example.com',
	email: 'hallo@example.com',
	nav: [
		{ label: 'Start', href: '/' },
		{ label: 'Über mich', href: '/#about' },
		{ label: 'Projekte', href: '/#projects' },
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
		always: ['vercel', 'adobeFonts', 'resend'],
		enabled: [],
		disabled: []
	},
	consent: {},
	features: {
		contactForm: true
	}
});

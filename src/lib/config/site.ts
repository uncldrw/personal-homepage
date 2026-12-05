export type NavLink = { label: string; href: string };

export const site = {
	name: 'Max Mustermann',
	description: 'Persönliche Homepage von Max Mustermann – Webentwicklung, Projekte und Kontakt.',
	email: 'hallo@example.com',
	nav: [
		{ label: 'Start', href: '/' },
		{ label: 'Über mich', href: '/#about' },
		{ label: 'Projekte', href: '/#projects' },
		{ label: 'Kontakt', href: '/kontakt' }
	] satisfies NavLink[],
	footerLinks: [
		{ label: 'Impressum', href: '/impressum' },
		{ label: 'Datenschutz', href: '/datenschutz' },
		{ label: 'Kontakt', href: '/kontakt' }
	] satisfies NavLink[]
};

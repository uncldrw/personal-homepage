import type { SiteConfig } from '../config/schema.ts';
import {
	categoryLabels as defaultLabels,
	consentBasis,
	services as builtin,
	type ServiceCategory,
	type ServiceDefinition
} from './registry.ts';

export type Catalog = ReturnType<typeof buildCatalog>;

export const categoryOrder: ServiceCategory[] = [
	'essential',
	'functional',
	'statistics',
	'marketing'
];

function normalize(url: string): string | null {
	try {
		const parsed = new URL(url.startsWith('//') ? `https:${url}` : url);
		if (!/^https?:$/.test(parsed.protocol)) return null;
		return `${parsed.hostname.replace(/^www\./, '')}${parsed.pathname}`;
	} catch {
		return null;
	}
}

export function hostOf(url: string): string | null {
	return normalize(url)?.split('/')[0] ?? null;
}

function withAdobeFonts(
	all: Record<string, ServiceDefinition>,
	adobe: SiteConfig['fonts']['adobe']
): void {
	if (!adobe) return;
	const base = all.adobeFonts;
	all.adobeFonts = {
		...base,
		...(adobe.requiresConsent && {
			category: 'functional',
			requiresConsent: true,
			purpose:
				'Für eine einheitliche Darstellung können Schriften von Servern von Adobe geladen werden. Das geschieht erst nach Ihrer Einwilligung, bis dahin nutzt die Website Systemschriften. Adobe setzt dabei nach eigenen Angaben keine Cookies.',
			legalBasis: consentBasis
		}),
		assets: {
			preconnect: ['https://use.typekit.net', 'https://p.typekit.net'],
			stylesheets: [`https://use.typekit.net/${encodeURIComponent(adobe.kitId)}.css`]
		}
	};
}

export function buildCatalog(site: SiteConfig) {
	const all: Record<string, ServiceDefinition> = { ...builtin };
	for (const custom of site.services.custom) all[custom.id] = custom;
	withAdobeFonts(all, site.fonts.adobe);

	for (const [id, patch] of Object.entries(site.services.overrides)) {
		const base = all[id];
		if (!base) throw new Error(`services.overrides: Unbekannter Dienst "${id}"`);
		all[id] = { ...base, ...patch, id, provider: { ...base.provider, ...patch.provider } };
	}

	const labels = Object.fromEntries(
		categoryOrder.map((c) => [c, { ...defaultLabels[c], ...site.consent.categories[c] }])
	) as Record<ServiceCategory, { label: string; description: string }>;

	const componentServices: Record<string, string> = Object.fromEntries(
		Object.values(all).flatMap((s) => (s.components ?? []).map((c) => [c, s.id]))
	);

	const embedPatterns = Object.values(all).flatMap((s) =>
		(s.embeds ?? []).map((pattern) => [pattern.replace(/^www\./, ''), s.id] as const)
	);

	function matchEmbed(src: string): string | null {
		const target = normalize(src);
		if (!target) return null;
		const hit = embedPatterns.find(
			([pattern]) => target.startsWith(pattern) || target.includes(`.${pattern}`)
		);
		return hit?.[1] ?? null;
	}

	return { all, labels, componentServices, matchEmbed };
}

export function isExternal(src: string, siteUrl: string): boolean {
	if (!/^(https?:)?\/\//.test(src)) return false;
	return hostOf(src) !== hostOf(siteUrl);
}

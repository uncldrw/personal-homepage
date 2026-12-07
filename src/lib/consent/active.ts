import detected from 'virtual:detected-services';
import { site } from '#lib/config/site.ts';
import { buildCatalog, categoryOrder, isExternal } from './catalog.ts';
import type { ServiceCategory, ServiceDefinition } from './registry.ts';

export const catalog = buildCatalog(site);

const devServices = ['youtube', 'googleMaps', 'openStreetMap'];

function resolveActive(): ServiceDefinition[] {
	const ids = new Set([...site.services.always, ...site.services.enabled, ...detected]);
	if (site.fonts.adobe) ids.add('adobeFonts');
	// Im Dev-Modus die Standard-Dienste einblenden, damit Banner und Einstellungen testbar sind.
	if (import.meta.env.DEV) for (const id of devServices) ids.add(id);
	for (const id of site.services.disabled) ids.delete(id);

	const unknown = [...ids].filter((id) => !(id in catalog.all));
	if (unknown.length) {
		throw new Error(`Unbekannte Dienste in der Site-Konfiguration: ${unknown.join(', ')}`);
	}
	return [...ids]
		.map((id) => catalog.all[id])
		.sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));
}

export const activeServices = resolveActive();

export const consentServices = activeServices.filter((s) => s.requiresConsent);

export const categoryLabels = catalog.labels;

export const activeCategories = categoryOrder
	.map((category) => ({
		category,
		...catalog.labels[category],
		services: activeServices.filter((s) => s.category === category)
	}))
	.filter((group) => group.services.length > 0);

export function isActive(id: string): boolean {
	return activeServices.some((s) => s.id === id);
}

export function getService(id: string): ServiceDefinition | undefined {
	return catalog.all[id];
}

export type EmbedResolution =
	| { kind: 'internal' }
	| { kind: 'service'; service: ServiceDefinition }
	| { kind: 'unknown'; host: string };

export function resolveEmbed(src: string, service?: string): EmbedResolution {
	if (service) {
		const definition = catalog.all[service];
		if (definition) return { kind: 'service', service: definition };
	}
	if (!isExternal(src, site.url)) return { kind: 'internal' };
	const id = catalog.matchEmbed(src);
	if (id) return { kind: 'service', service: catalog.all[id] };
	const host = src.replace(/^(https?:)?\/\//, '').split('/')[0];
	return { kind: 'unknown', host };
}

export type { ServiceCategory };

export const consentVersion = `${site.consent.revision}:${consentServices
	.map((s) => s.id)
	.sort()
	.join(',')}`;

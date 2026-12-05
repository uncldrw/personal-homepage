import detected from 'virtual:detected-services';
import { site } from '#lib/config/site.ts';
import { isServiceId, services, type ServiceDefinition } from './registry.ts';

function resolveActive(): ServiceDefinition[] {
	const ids = new Set([...site.services.always, ...site.services.enabled, ...detected]);
	for (const id of site.services.disabled) ids.delete(id);

	const unknown = [...ids].filter((id) => !isServiceId(id));
	if (unknown.length) {
		throw new Error(`Unbekannte Dienste in der Site-Konfiguration: ${unknown.join(', ')}`);
	}
	return [...ids].filter(isServiceId).map((id) => services[id]);
}

export const activeServices = resolveActive();

export const consentServices = activeServices.filter((s) => s.requiresConsent);

export function isActive(id: string): boolean {
	return activeServices.some((s) => s.id === id);
}

export const consentVersion = `${site.consent.revision}:${consentServices
	.map((s) => s.id)
	.sort()
	.join(',')}`;

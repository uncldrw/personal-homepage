import { browser } from '$app/env';
import { site } from '#lib/config/site.ts';
import { consentServices, consentVersion, getService } from './active.ts';
import type { ServiceCategory } from './registry.ts';

type StoredConsent = {
	version: string;
	timestamp: string;
	services: Record<string, boolean>;
};

export type ConsentTab = 'overview' | 'settings';

export type ConsentChange = { services: Record<string, boolean> };

function read(): StoredConsent | null {
	try {
		const raw = localStorage.getItem(site.consent.storageKey);
		if (!raw) return null;
		const parsed = JSON.parse(raw) as StoredConsent;
		return parsed.version === consentVersion ? parsed : null;
	} catch {
		return null;
	}
}

class ConsentManager {
	decisions = $state<Record<string, boolean>>({});
	decided = $state(false);
	ready = $state(false);
	bannerOpen = $state(false);
	tab = $state<ConsentTab>('overview');
	/** Wird bei jedem openSettings() erhöht, damit das Banner den Fokus setzen kann. */
	focusRequest = $state(0);
	sessionAllowed = $state<Record<string, boolean>>({});

	readonly needed = consentServices.length > 0;

	init() {
		if (!browser || this.ready) return;
		const stored = read();
		if (stored) {
			this.decisions = stored.services;
			this.decided = true;
		}
		// Im Dev-Modus erscheint das Banner bei jedem Seitenaufruf, damit es sich testen lässt.
		// Gespeicherte Entscheidungen gelten trotzdem weiter.
		this.bannerOpen = import.meta.env.DEV || (this.needed && !this.decided);
		this.ready = true;
		this.#emit();
	}

	has(id: string): boolean {
		if (getService(id)?.requiresConsent === false) return true;
		return Boolean(this.decisions[id] || this.sessionAllowed[id]);
	}

	hasCategory(category: ServiceCategory): boolean {
		const inCategory = consentServices.filter((s) => s.category === category);
		return inCategory.length === 0 || inCategory.every((s) => this.has(s.id));
	}

	canRemember(id: string): boolean {
		return consentServices.some((s) => s.id === id);
	}

	allowOnce(id: string) {
		this.sessionAllowed[id] = true;
		this.#emit();
	}

	allow(id: string) {
		this.save({ ...this.decisions, [id]: true });
	}

	allowCategory(category: ServiceCategory) {
		this.save({
			...this.decisions,
			...Object.fromEntries(
				consentServices.filter((s) => s.category === category).map((s) => [s.id, true])
			)
		});
	}

	acceptAll() {
		this.save(Object.fromEntries(consentServices.map((s) => [s.id, true])));
	}

	rejectAll() {
		this.save(Object.fromEntries(consentServices.map((s) => [s.id, false])));
	}

	save(services: Record<string, boolean>) {
		const filtered = Object.fromEntries(
			consentServices.map((s) => [s.id, Boolean(services[s.id])])
		);
		this.decisions = filtered;
		this.decided = true;
		this.bannerOpen = false;
		this.tab = 'overview';
		for (const id of Object.keys(this.sessionAllowed)) {
			if (!filtered[id] && this.canRemember(id)) delete this.sessionAllowed[id];
		}
		if (!browser) return;
		const stored: StoredConsent = {
			version: consentVersion,
			timestamp: new Date().toISOString(),
			services: filtered
		};
		localStorage.setItem(site.consent.storageKey, JSON.stringify(stored));
		this.#emit();
	}

	/** Öffnet das Banner (z. B. über den Footer-Link) – immer zuerst in der Übersicht. */
	openSettings() {
		this.tab = 'overview';
		this.bannerOpen = true;
		this.focusRequest++;
	}

	/** Schließt das Banner ohne Änderung – nur möglich, wenn bereits eine Auswahl existiert. */
	close() {
		if (this.needed && !this.decided) return;
		this.bannerOpen = false;
		this.tab = 'overview';
	}

	#emit() {
		if (!browser) return;
		const services = Object.fromEntries(consentServices.map((s) => [s.id, this.has(s.id)]));
		window.dispatchEvent(
			new CustomEvent<ConsentChange>('consent:change', { detail: { services } })
		);
	}
}

export const consent = new ConsentManager();

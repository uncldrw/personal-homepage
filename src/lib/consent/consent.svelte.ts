import { browser } from '$app/env';
import { site } from '#lib/config/site.ts';
import { consentServices, consentVersion } from './active.ts';

type StoredConsent = {
	version: string;
	timestamp: string;
	services: Record<string, boolean>;
};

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
	settingsOpen = $state(false);
	sessionAllowed = $state<Record<string, boolean>>({});

	readonly needed = consentServices.length > 0;

	init() {
		if (!browser || this.ready) return;
		const stored = read();
		if (stored) {
			this.decisions = stored.services;
			this.decided = true;
		}
		this.ready = true;
	}

	has(id: string): boolean {
		return Boolean(this.decisions[id] || this.sessionAllowed[id]);
	}

	allowOnce(id: string) {
		this.sessionAllowed[id] = true;
	}

	allow(id: string) {
		this.save({ ...this.decisions, [id]: true });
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
		this.settingsOpen = false;
		const revoked = Object.keys(this.sessionAllowed).filter((id) => !filtered[id]);
		for (const id of revoked) delete this.sessionAllowed[id];
		if (!browser) return;
		const stored: StoredConsent = {
			version: consentVersion,
			timestamp: new Date().toISOString(),
			services: filtered
		};
		localStorage.setItem(site.consent.storageKey, JSON.stringify(stored));
	}

	openSettings() {
		this.settingsOpen = true;
	}
}

export const consent = new ConsentManager();

export type ServiceCategory = 'essential' | 'functional' | 'statistics' | 'marketing';

export type ServiceDefinition = {
	id: string;
	name: string;
	category: ServiceCategory;
	requiresConsent: boolean;
	provider: { name: string; address: string; privacyUrl: string };
	purpose: string;
	data: string;
	legalBasis: string;
	cookies?: string;
	thirdCountry?: string;
	components?: string[];
	embeds?: string[];
	assets?: ServiceAssets;
};

export type ServiceAssets = {
	stylesheets?: string[];
	scripts?: string[];
	preconnect?: string[];
};

export const categoryLabels: Record<ServiceCategory, { label: string; description: string }> = {
	essential: {
		label: 'Notwendig',
		description:
			'Für den Betrieb der Website erforderlich. Diese Dienste lassen sich nicht abwählen.'
	},
	functional: {
		label: 'Externe Medien',
		description:
			'Inhalte von Drittanbietern wie Videos, Karten oder Schriften. Beim Laden werden Daten an den Anbieter übertragen.'
	},
	statistics: {
		label: 'Statistik',
		description: 'Hilft uns zu verstehen, wie die Website genutzt wird.'
	},
	marketing: {
		label: 'Marketing',
		description: 'Wird genutzt, um Inhalte und Werbung anbieterübergreifend zu personalisieren.'
	}
};

export const consentBasis =
	'Ihre Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Sie können die Einwilligung jederzeit über die Cookie-Einstellungen mit Wirkung für die Zukunft widerrufen.';

export const usDpf =
	'Eine Übermittlung personenbezogener Daten in die USA ist möglich. Der Anbieter ist nach dem EU-US Data Privacy Framework zertifiziert.';

export const services = {
	vercel: {
		id: 'vercel',
		name: 'Vercel (Hosting)',
		category: 'essential',
		requiresConsent: false,
		provider: {
			name: 'Vercel Inc.',
			address: '440 N Barranca Ave #4133, Covina, CA 91723, USA',
			privacyUrl: 'https://vercel.com/legal/privacy-policy'
		},
		purpose:
			'Diese Website wird bei Vercel gehostet. Beim Aufruf verarbeitet der Anbieter technisch notwendige Daten, um die Seite auszuliefern, ihre Stabilität zu sichern und Angriffe abzuwehren.',
		data: 'IP-Adresse, Datum und Uhrzeit des Abrufs, aufgerufene URL, Referrer, Browser- und Betriebssystemangaben (Server-Logfiles).',
		legalBasis:
			'Unser berechtigtes Interesse an einer sicheren und zuverlässigen Bereitstellung der Website gemäß Art. 6 Abs. 1 lit. f DSGVO. Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung.',
		thirdCountry: usDpf
	},
	resend: {
		id: 'resend',
		name: 'Resend (E-Mail-Versand)',
		category: 'essential',
		requiresConsent: false,
		provider: {
			name: 'Resend, Inc.',
			address: '2261 Market Street #5039, San Francisco, CA 94114, USA',
			privacyUrl: 'https://resend.com/legal/privacy-policy'
		},
		purpose:
			'Nachrichten aus dem Kontaktformular werden über den Dienst Resend als E-Mail an uns zugestellt.',
		data: 'Die Angaben aus dem Kontaktformular (Name, E-Mail-Adresse, Nachricht) sowie technische Metadaten des Versands.',
		legalBasis:
			'Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag zusammenhängt, sonst unser berechtigtes Interesse an der Bearbeitung von Anfragen gemäß Art. 6 Abs. 1 lit. f DSGVO. Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung.',
		thirdCountry: usDpf
	},
	adobeFonts: {
		id: 'adobeFonts',
		name: 'Adobe Fonts',
		category: 'essential',
		requiresConsent: false,
		provider: {
			name: 'Adobe Systems Software Ireland Limited',
			address: '4–6 Riverwalk, Citywest Business Park, Dublin 24, Irland',
			privacyUrl: 'https://www.adobe.com/de/privacy/policies/adobe-fonts.html'
		},
		purpose:
			'Für eine einheitliche Darstellung lädt diese Website Schriften von Servern von Adobe. Adobe setzt dabei nach eigenen Angaben keine Cookies.',
		data: 'IP-Adresse, Informationen zur aufgerufenen Seite und zu den geladenen Schriften.',
		legalBasis:
			'Unser berechtigtes Interesse an einer einheitlichen und ansprechenden Darstellung gemäß Art. 6 Abs. 1 lit. f DSGVO.',
		thirdCountry: usDpf
	},
	youtube: {
		id: 'youtube',
		name: 'YouTube',
		category: 'functional',
		requiresConsent: true,
		provider: {
			name: 'Google Ireland Limited',
			address: 'Gordon House, Barrow Street, Dublin 4, Irland',
			privacyUrl: 'https://policies.google.com/privacy'
		},
		purpose:
			'Wir binden Videos von YouTube im erweiterten Datenschutzmodus (youtube-nocookie.com) ein. Das Video wird erst geladen, wenn Sie es aktiv anklicken oder YouTube in den Cookie-Einstellungen erlaubt haben.',
		data: 'IP-Adresse, Geräte- und Browserinformationen, aufgerufene Seite, Interaktionen mit dem Video.',
		cookies:
			'YouTube kann nach dem Start des Videos Cookies und ähnliche Technologien (z. B. Local Storage) auf Ihrem Endgerät speichern.',
		legalBasis: consentBasis,
		thirdCountry: usDpf,
		components: ['YouTube'],
		embeds: ['youtube-nocookie.com/embed', 'youtube.com/embed', 'youtu.be/']
	},
	googleMaps: {
		id: 'googleMaps',
		name: 'Google Maps',
		category: 'functional',
		requiresConsent: true,
		provider: {
			name: 'Google Ireland Limited',
			address: 'Gordon House, Barrow Street, Dublin 4, Irland',
			privacyUrl: 'https://policies.google.com/privacy'
		},
		purpose:
			'Zur Darstellung von Karten und Anfahrtsbeschreibungen binden wir Google Maps ein. Die Karte wird erst geladen, wenn Sie zustimmen.',
		data: 'IP-Adresse, Geräte- und Browserinformationen, Interaktionen mit der Karte und ggf. Standortdaten.',
		cookies: 'Google kann beim Laden der Karte Cookies auf Ihrem Endgerät speichern.',
		legalBasis: consentBasis,
		thirdCountry: usDpf,
		components: ['GoogleMap'],
		embeds: ['google.com/maps', 'maps.google.com/', 'google.de/maps']
	},
	openStreetMap: {
		id: 'openStreetMap',
		name: 'OpenStreetMap',
		category: 'functional',
		requiresConsent: true,
		provider: {
			name: 'OpenStreetMap Foundation',
			address:
				'St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich',
			privacyUrl: 'https://osmfoundation.org/wiki/Privacy_Policy'
		},
		purpose:
			'Zur Darstellung von Karten binden wir OpenStreetMap ein. Die Karte wird erst geladen, wenn Sie zustimmen.',
		data: 'IP-Adresse, Geräte- und Browserinformationen sowie die abgerufenen Kartenausschnitte.',
		legalBasis: consentBasis,
		thirdCountry:
			'Die Daten werden im Vereinigten Königreich verarbeitet. Für das Vereinigte Königreich besteht ein Angemessenheitsbeschluss der EU-Kommission.',
		components: ['OsmMap'],
		embeds: ['openstreetmap.org/export/embed']
	}
} satisfies Record<string, ServiceDefinition>;

export type ServiceId = keyof typeof services;

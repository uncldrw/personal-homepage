<script lang="ts">
	import { site } from '#lib/config/site.ts';
	import { activeCategories, consentServices } from '#lib/consent/active.ts';
	import type { ServiceDefinition } from '#lib/consent/registry.ts';
	import ConsentSettingsLink from '#lib/components/consent/ConsentSettingsLink.svelte';
	import Address from './Address.svelte';
	import DraftNotice from './DraftNotice.svelte';

	const { owner, legal, features } = site;
	const essential = activeCategories.find((g) => g.category === 'essential');
	const optional = activeCategories.filter((g) => g.category !== 'essential');
	const headings: Record<string, string> = {
		functional: 'Eingebundene Inhalte und Dienste Dritter',
		statistics: 'Statistik und Reichweitenmessung',
		marketing: 'Marketing'
	};
</script>

<DraftNotice />

<h2>Verantwortlicher</h2>
<Address name={owner.name} company={owner.company} address={owner.address} />
<p>E-Mail: <a href="mailto:{owner.email}">{owner.email}</a></p>

<h2>Allgemeines zur Datenverarbeitung</h2>
<p>
	Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung einer funktionsfähigen
	Website sowie unserer Inhalte und Leistungen erforderlich ist. Die jeweilige Rechtsgrundlage
	nennen wir bei den einzelnen Verarbeitungen. Diese Website ist durch eine SSL- bzw.
	TLS-Verschlüsselung geschützt, erkennbar an „https://“ in der Adresszeile Ihres Browsers.
</p>

{#snippet service(s: ServiceDefinition)}
	<h3>{s.name}</h3>
	<p>{s.purpose}</p>
	<p><strong>Verarbeitete Daten:</strong> {s.data}</p>
	{#if s.cookies}<p><strong>Cookies:</strong> {s.cookies}</p>{/if}
	<p><strong>Rechtsgrundlage:</strong> {s.legalBasis}</p>
	{#if s.thirdCountry}<p><strong>Drittlandübermittlung:</strong> {s.thirdCountry}</p>{/if}
	<p>
		<strong>Anbieter:</strong>
		{s.provider.name}, {s.provider.address}.
		<a href={s.provider.privacyUrl} rel="noopener noreferrer" target="_blank">
			Datenschutzerklärung des Anbieters
		</a>
	</p>
{/snippet}

{#if essential}
	<h2>Hosting und technisch notwendige Dienste</h2>
	{#each essential.services as s (s.id)}
		{@render service(s)}
	{/each}
{/if}

{#if consentServices.length}
	<h2>Einwilligungsverwaltung</h2>
	<p>
		Dienste, die eine Einwilligung erfordern, laden wir erst, wenn Sie zugestimmt haben. Das
		betrifft derzeit: {consentServices.map((s) => s.name).join(', ')}. Ihre Auswahl speichern wir
		zusammen mit Datum und Uhrzeit im Local Storage Ihres Browsers, damit wir Sie nicht bei jedem
		Besuch erneut fragen müssen. Dabei werden keine Daten an uns oder Dritte übertragen.
		Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG in Verbindung mit Art. 6 Abs. 1 lit. c DSGVO
		(Nachweis der Einwilligung). Sie können Ihre Auswahl jederzeit ändern oder widerrufen:
		<ConsentSettingsLink class="underline" />
	</p>
{/if}

{#each optional as group (group.category)}
	<h2>{headings[group.category] ?? group.label}</h2>
	{#each group.services as s (s.id)}
		{@render service(s)}
	{/each}
{/each}

{#if features.contactForm}
	<h2>Kontaktformular und E-Mail</h2>
	<p>
		Wenn Sie uns über das Kontaktformular oder per E-Mail kontaktieren, verarbeiten wir Ihre Angaben
		(Name, E-Mail-Adresse, Nachricht), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6
		Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit einem Vertrag zusammenhängt, andernfalls unser
		berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f DSGVO). Wir
		löschen die Daten, sobald Ihre Anfrage abschließend bearbeitet ist und keine gesetzlichen
		Aufbewahrungspflichten entgegenstehen.
	</p>
{/if}

<h2>Ihre Rechte</h2>
<p>
	Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
	Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen
	Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21). Eine erteilte Einwilligung können
	Sie jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3 DSGVO).
</p>
<p>
	Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77
	DSGVO){#if legal.supervisoryAuthority}, zum Beispiel bei der für uns zuständigen Behörde:
		<a href={legal.supervisoryAuthority.url} rel="noopener noreferrer" target="_blank">
			{legal.supervisoryAuthority.name}
		</a>{/if}.
</p>

{#if legal.lastUpdated}
	<p><em>Stand: {legal.lastUpdated}</em></p>
{/if}

<script lang="ts">
	import { site } from '#lib/config/site.ts';
	import Address from './Address.svelte';
	import DraftNotice from './DraftNotice.svelte';

	const { owner, legal } = site;
</script>

<DraftNotice />

<h2>Angaben gemäß § 5 DDG</h2>
<Address name={owner.name} company={owner.company} address={owner.address} />

<h2>Kontakt</h2>
<p>
	{#if owner.phone}Telefon: {owner.phone}<br />{/if}
	E-Mail: <a href="mailto:{owner.email}">{owner.email}</a>
</p>

{#if owner.registry}
	<h2>Registereintrag</h2>
	<p>{owner.registry}</p>
{/if}

{#if owner.vatId}
	<h2>Umsatzsteuer-ID</h2>
	<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {owner.vatId}</p>
{/if}

{#if legal.editorial}
	<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
	<Address name={legal.editorial.name} address={legal.editorial.address ?? owner.address} />
{/if}

<h2>Verbraucherstreitbeilegung</h2>
<p>{legal.consumerDisputeNote}</p>

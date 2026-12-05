<script lang="ts">
	import type { SiteConfig } from '#lib/config/site.ts';

	type Props = { name: string; company?: string; address: SiteConfig['owner']['address'] };

	let { name, company, address }: Props = $props();
</script>

<p>
	{#if company}{company}<br />{/if}
	{name}<br />
	{address.street}<br />
	{address.postalCode}
	{address.city}<br />
	{address.country}
</p>

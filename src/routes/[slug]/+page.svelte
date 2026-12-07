<script lang="ts">
	import PageTemplate from '#lib/components/PageTemplate.svelte';
	import { consentEmbeds } from '#lib/components/embeds/consentEmbeds.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageTemplate title={data.page.title} description={data.page.description}>
	{#key data.page.html}
		<div {@attach consentEmbeds()} class="contents">
			<!-- Inhalte stammen aus eigenen Markdown-Dateien im Repo, daher ist {@html} unbedenklich. -->
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.page.html}
		</div>
	{/key}
</PageTemplate>

<script lang="ts">
	import { consent } from '#lib/consent/consent.svelte.ts';

	let { class: className = '' }: { class?: string } = $props();
</script>

{#if consent.needed}
	<button type="button" class={className} onclick={() => consent.openSettings()}>
		Cookie-Einstellungen
	</button>
{/if}

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';

	type Props = {
		id?: string;
		title?: string;
		subtitle?: string;
		tone?: 'default' | 'alt' | 'primary';
		/** Die erste Sektion der Startseite trägt das einzige h1 der Seite. */
		headingLevel?: 1 | 2;
		children: Snippet;
	};

	let { id, title, subtitle, tone = 'default', headingLevel = 2, children }: Props = $props();

	const tones = {
		default: 'bg-surface text-ink',
		alt: 'bg-surface-alt text-ink',
		primary: 'bg-primary-700 text-surface'
	};

	const headingId = $derived(title ? `${id ?? 'section'}-title` : undefined);
</script>

<section {id} aria-labelledby={headingId} class="scroll-mt-20 py-16 sm:py-24 {tones[tone]}">
	<Container>
		{#if title}
			<svelte:element
				this={`h${headingLevel}`}
				id={headingId}
				class={headingLevel === 1
					? 'text-4xl font-bold tracking-tight sm:text-5xl'
					: 'text-3xl font-bold tracking-tight'}
			>
				{title}
			</svelte:element>
		{/if}
		{#if subtitle}
			<p class="mt-3 text-lg {tone === 'primary' ? 'text-primary-100' : 'text-ink-muted'}">
				{subtitle}
			</p>
		{/if}
		<div class={title || subtitle ? 'mt-8' : ''}>
			{@render children()}
		</div>
	</Container>
</section>

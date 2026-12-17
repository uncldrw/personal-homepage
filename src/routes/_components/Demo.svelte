<!--
	Rahmen für eine Komponente auf der Testseite: Name, Datei, Erwartungen zum Abhaken,
	optionale Steuerelemente und die Demo selbst.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		id: string;
		name: string;
		file?: string;
		expect: string[];
		/** Klassen für den Demo-Bereich, z. B. `p-0` für randlose Inhalte. */
		class?: string;
		controls?: Snippet;
		children: Snippet;
	};

	let { id, name, file, expect, class: className = 'p-5', controls, children }: Props = $props();
</script>

<!-- overflow-clip statt overflow-hidden, damit sticky Inhalte (ScrollScene) funktionieren. -->
<article
	{id}
	data-demo
	class="scroll-mt-24 overflow-clip rounded-xl border border-ink/10 bg-surface shadow-sm"
>
	<header
		class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-ink/10 bg-surface-alt px-5 py-3"
	>
		<h3 class="font-mono text-base font-semibold text-ink">{name}</h3>
		{#if file}<code class="text-xs text-ink-muted">{file}</code>{/if}
	</header>

	<ul class="space-y-1 border-b border-ink/10 px-5 py-3 text-sm text-ink-muted">
		{#each expect as item, i (i)}
			<li>
				<label class="flex cursor-pointer items-start gap-2 has-checked:line-through">
					<input type="checkbox" class="mt-0.5 accent-primary-600" />
					<span>{item}</span>
				</label>
			</li>
		{/each}
	</ul>

	{#if controls}
		<div
			class="flex flex-wrap items-center gap-3 border-b border-ink/10 bg-primary-50/50 px-5 py-3 text-sm"
		>
			{@render controls()}
		</div>
	{/if}

	<div class={className}>
		{@render children()}
	</div>
</article>

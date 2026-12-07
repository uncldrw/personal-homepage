<!--
	Inhalt eines Reiters – beliebiges Markup oder ganze Komponenten.

	Standard: Nur der aktive Inhalt wird gerendert, beim Wechsel also neu gemountet (frischer
	Zustand). Mit `keepMounted` bleiben alle Inhalte im DOM (nur `hidden`) und behalten ihren
	Zustand – z. B. Formulareingaben.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { getTabs } from './tabs.ts';

	type Props = HTMLAttributes<HTMLDivElement> & {
		value: string;
		keepMounted?: boolean;
		children: Snippet;
	};

	let { value, keepMounted = false, children, ...rest }: Props = $props();

	const tabs = getTabs();
	const selected = $derived(tabs.value === value);
</script>

{#if selected || keepMounted}
	<!-- tabindex: Panel ist per Tab-Taste erreichbar, auch wenn es nur Text enthält. -->
	<div
		{...rest}
		role="tabpanel"
		id={tabs.panelId(value)}
		aria-labelledby={tabs.tabId(value)}
		tabindex="0"
		hidden={!selected}
	>
		{@render children()}
	</div>
{/if}

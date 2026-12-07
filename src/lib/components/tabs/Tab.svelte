<!-- Ein Reiter. Der Inhalt (children) ist die Beschriftung – Text, Icons oder Markup. -->
<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { getTabs, tabStyles } from './tabs.ts';

	type Props = Omit<HTMLButtonAttributes, 'value'> & {
		/** Verknüpft den Reiter mit dem <TabPanel> gleichen Werts. Nur Buchstaben, Ziffern, - und _. */
		value: string;
		children: Snippet;
	};

	let { value, disabled = false, class: className = '', children, ...rest }: Props = $props();

	const tabs = getTabs();

	// Ohne vorgegebenen Wert wird der erste aktivierbare Reiter aktiv – auf Server und Client gleich.
	// Bewusst nur einmal beim Initialisieren, nicht reaktiv.
	untrack(() => {
		if (tabs.value === undefined && !disabled) tabs.select(value);
	});

	const selected = $derived(tabs.value === value);
</script>

<button
	{...rest}
	type="button"
	role="tab"
	id={tabs.tabId(value)}
	aria-selected={selected}
	aria-controls={selected ? tabs.panelId(value) : undefined}
	tabindex={selected ? 0 : -1}
	{disabled}
	class={[tabStyles[tabs.variant], className]}
	onclick={() => tabs.select(value)}
>
	{@render children()}
</button>

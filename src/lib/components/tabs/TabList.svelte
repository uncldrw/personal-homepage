<!--
	Leiste mit den <Tab>s. Bedienung per Tastatur: ←/→ wechseln, Pos1/Ende springen an den Anfang
	bzw. das Ende. Braucht eine Beschriftung über `aria-label` oder `aria-labelledby`.
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { getTabs, listStyles } from './tabs.ts';

	type Props = HTMLAttributes<HTMLDivElement> & { children: Snippet };

	let { class: className = '', children, ...rest }: Props = $props();

	const tabs = getTabs();

	function onkeydown(event: KeyboardEvent & { currentTarget: HTMLDivElement }) {
		const items = [
			...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')
		];
		const index = items.indexOf(event.target as HTMLButtonElement);
		if (index === -1) return;

		const next = {
			ArrowRight: (index + 1) % items.length,
			ArrowLeft: (index - 1 + items.length) % items.length,
			Home: 0,
			End: items.length - 1
		}[event.key];
		if (next === undefined) return;

		event.preventDefault();
		items[next].focus();
		items[next].click();
	}
</script>

<div {...rest} role="tablist" class={[listStyles[tabs.variant], className]} {onkeydown}>
	{@render children()}
</div>

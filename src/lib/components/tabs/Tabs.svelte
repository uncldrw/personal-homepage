<!--
	Tabs aus beliebig vielen Reitern; Beschriftung und Inhalt können beliebiges Markup oder
	ganze Komponenten sein. Ohne `value` ist der erste Tab aktiv.

	<Tabs variant="pill" bind:value={billing}>
		<TabList aria-label="Abrechnung">
			<Tab value="monthly">Monatlich</Tab>
			<Tab value="yearly">Jährlich</Tab>
		</TabList>
		<TabPanel value="monthly"><PriceCard price={29} /></TabPanel>
		<TabPanel value="yearly"><PriceCard price={290} /></TabPanel>
	</Tabs>
-->
<script lang="ts" generics="T extends string">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { setTabs, type TabsVariant } from './tabs.ts';

	type Props = HTMLAttributes<HTMLDivElement> & {
		/** Aktiver Tab, per `bind:value` steuerbar. Standard: der erste Tab. */
		value?: T;
		variant?: TabsVariant;
		children: Snippet;
	};

	let { value = $bindable(), variant = 'underline', children, ...rest }: Props = $props();

	const uid = $props.id();
	let root: HTMLDivElement;

	setTabs({
		get variant() {
			return variant;
		},
		get value() {
			return value;
		},
		select(next) {
			// Tab-Werte kommen aus <Tab value>; dort ist der Typ nicht bekannt.
			// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
			value = next as T;
		},
		tabId: (v) => `${uid}-tab-${v}`,
		panelId: (v) => `${uid}-panel-${v}`
	});

	/** Fokus auf den aktiven Tab setzen (z. B. beim Öffnen eines Dialogs). */
	export function focus() {
		root.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus();
	}
</script>

<div bind:this={root} {...rest}>
	{@render children()}
</div>

<!--
	Gruppiert mehrere <AccordionItem>s. Standard: Es ist immer nur ein Eintrag offen.
	Mit `multiple` können beliebig viele gleichzeitig offen sein.

	<Accordion>
		<AccordionItem title="Was kostet das?">Ein einfacher Text.</AccordionItem>
		<AccordionItem title="Projekte" open>
			<ProjectGrid {projects} />
		</AccordionItem>
	</Accordion>
-->
<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { AccordionGroup, setAccordionGroup } from './accordion.svelte.ts';

	type Props = HTMLAttributes<HTMLDivElement> & {
		/** Mehrere Einträge gleichzeitig offen lassen. */
		multiple?: boolean;
		children: Snippet;
	};

	let { multiple = false, class: className = '', children, ...rest }: Props = $props();

	setAccordionGroup(new AccordionGroup(() => multiple));
</script>

<div class={['divide-y divide-ink/10 border-y border-ink/10', className]} {...rest}>
	{@render children()}
</div>

<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLAnchorAttributes &
		HTMLButtonAttributes & {
			href?: string;
			variant?: 'primary' | 'secondary' | 'ghost';
			size?: 'sm' | 'md';
			/** Icon vor der Beschriftung (z. B. ein Lucide-Icon). */
			iconStart?: Component<{ class?: string }>;
			/** Icon nach der Beschriftung (z. B. `ArrowRight`). */
			iconEnd?: Component<{ class?: string }>;
			children: Snippet;
		};

	let {
		href,
		variant = 'primary',
		size = 'md',
		type = 'button',
		iconStart: IconStart,
		iconEnd: IconEnd,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variants = {
		primary: 'bg-primary-600 text-surface hover:bg-primary-700',
		secondary: 'bg-surface text-primary-700 ring-1 ring-primary-100 hover:bg-primary-50',
		ghost: 'text-primary-700 hover:bg-primary-50'
	};

	// Optischer Ausgleich: Auf der Icon-Seite 4 px weniger Innenabstand, weil das Icon
	// selbst Luft im Rahmen hat und die Beschriftung sonst aus der Mitte rutscht.
	// Siehe docs/design-system.md § 5.1.
	const sizes = {
		sm: { y: 'py-2 text-sm', start: 'pl-3', end: 'pr-3', iconStart: 'pl-2', iconEnd: 'pr-2' },
		md: { y: 'py-2.5', start: 'pl-5', end: 'pr-5', iconStart: 'pl-4', iconEnd: 'pr-4' }
	};

	const base =
		'inline-flex items-center justify-center gap-2 rounded-lg text-center font-medium transition-colors';

	// Svelte setzt Klassen-Arrays wie clsx zusammen; so funktionieren auch Objekt-/Array-Klassen.
	const classes = $derived.by(() => {
		const s = sizes[size];
		return [
			base,
			s.y,
			IconStart ? s.iconStart : s.start,
			IconEnd ? s.iconEnd : s.end,
			variants[variant],
			className
		];
	});
</script>

{#snippet content()}
	{#if IconStart}<IconStart class="size-4 shrink-0" aria-hidden="true" />{/if}
	{@render children()}
	{#if IconEnd}<IconEnd class="size-4 shrink-0" aria-hidden="true" />{/if}
{/snippet}

{#if href}
	<a {href} class={classes} {...rest}>{@render content()}</a>
{:else}
	<button {type} class={classes} {...rest}>{@render content()}</button>
{/if}

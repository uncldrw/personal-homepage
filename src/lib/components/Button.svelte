<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLAnchorAttributes &
		HTMLButtonAttributes & {
			href?: string;
			variant?: 'primary' | 'secondary' | 'ghost';
			size?: 'sm' | 'md';
			children: Snippet;
		};

	let {
		href,
		variant = 'primary',
		size = 'md',
		type = 'button',
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variants = {
		primary: 'bg-primary-600 text-surface hover:bg-primary-700',
		secondary: 'bg-surface text-primary-700 ring-1 ring-primary-100 hover:bg-primary-50',
		ghost: 'text-primary-700 hover:bg-primary-50'
	};

	const sizes = {
		sm: 'px-3 py-2 text-sm',
		md: 'px-5 py-2.5'
	};

	const base =
		'inline-flex items-center justify-center gap-2 rounded-lg text-center font-medium transition-colors';

	// Svelte setzt Klassen-Arrays wie clsx zusammen; so funktionieren auch Objekt-/Array-Klassen.
	const classes = $derived([base, sizes[size], variants[variant], className]);
</script>

{#if href}
	<a {href} class={classes} {...rest}>{@render children()}</a>
{:else}
	<button {type} class={classes} {...rest}>{@render children()}</button>
{/if}

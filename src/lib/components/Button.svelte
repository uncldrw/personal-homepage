<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Props = HTMLAnchorAttributes &
		HTMLButtonAttributes & {
			href?: string;
			variant?: 'primary' | 'secondary' | 'ghost';
			children: Snippet;
		};

	let { href, variant = 'primary', type = 'button', children, ...rest }: Props = $props();

	const variants = {
		primary: 'bg-primary-600 text-surface hover:bg-primary-700',
		secondary: 'bg-surface text-primary-700 ring-1 ring-primary-100 hover:bg-primary-50',
		ghost: 'text-primary-700 hover:bg-primary-50'
	};

	const base =
		'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-medium transition-colors';
</script>

{#if href}
	<a {href} class="{base} {variants[variant]}" {...rest}>{@render children()}</a>
{:else}
	<button {type} class="{base} {variants[variant]}" {...rest}>{@render children()}</button>
{/if}

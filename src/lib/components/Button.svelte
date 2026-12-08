<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Icon = Component<{ class?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;

	type Props = HTMLAnchorAttributes &
		HTMLButtonAttributes & {
			href?: string;
			variant?: 'primary' | 'secondary' | 'ghost';
			/** Voreinstellung für Schrift, Abstände und Icon. */
			size?: 'sm' | 'md' | 'lg';
			/** Stufenloser Faktor auf die Größe, z. B. `1.25`. Alles skaliert mit. */
			scale?: number;
			/** Icon vor der Beschriftung (z. B. ein Lucide-Icon). */
			iconStart?: Icon;
			/** Icon nach der Beschriftung (z. B. `ArrowRight`). */
			iconEnd?: Icon;
			children: Snippet;
		};

	let {
		href,
		variant = 'primary',
		size = 'md',
		scale,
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

	const base =
		'btn inline-flex items-center justify-center text-center font-medium transition-colors cursor-pointer';

	// Svelte setzt Klassen-Arrays wie clsx zusammen; so funktionieren auch Objekt-/Array-Klassen.
	const classes = $derived([base, `btn-${size}`, variants[variant], className]);
</script>

{#snippet content()}
	{#if IconStart}<IconStart class="btn-icon" aria-hidden="true" />{/if}
	{@render children()}
	{#if IconEnd}<IconEnd class="btn-icon" aria-hidden="true" />{/if}
{/snippet}

{#if href}
	<a
		{href}
		class={classes}
		data-icon-start={IconStart ? '' : undefined}
		data-icon-end={IconEnd ? '' : undefined}
		style:--btn-scale={scale}
		{...rest}
	>
		{@render content()}
	</a>
{:else}
	<button
		{type}
		class={classes}
		data-icon-start={IconStart ? '' : undefined}
		data-icon-end={IconEnd ? '' : undefined}
		style:--btn-scale={scale}
		{...rest}
	>
		{@render content()}
	</button>
{/if}

<style>
	/*
	 * Alle Maße hängen an der Schriftgröße (em), die Schrift ist --btn-font × --btn-scale.
	 * Öffentliche Variablen (--btn-*) setzt die Komponente nie selbst, sie liefert nur
	 * Fallbacks über interne Variablen (--_*). So gewinnen Überschreibungen per `style`
	 * oder Tailwind `[--btn-px:2em]`, obwohl Tailwind-Utilities in einem @layer liegen.
	 * Werte als calc(Xem / Y) = X px bei Y px Schrift.
	 */
	.btn {
		--_font: var(--btn-font, 1rem);
		--_px: var(--btn-px, 1.25em); /* 20 px bei 16 px */
		--_py: var(--btn-py, 0.625em); /* 10 px */
		--_gap: var(--btn-gap, 0.5em); /* 8 px */
		--_icon: var(--btn-icon, 1em); /* 16 px */
		--_radius: var(--btn-radius, 0.5em); /* 8 px */
		/* Optischer Ausgleich: weniger Padding auf der Icon-Seite (design-system.md § 5.1). */
		--_optical: var(--btn-optical, 0.25em); /* 4 px */

		font-size: calc(var(--_font) * var(--btn-scale, 1));
		padding-block: var(--_py);
		padding-inline: var(--_px);
		gap: var(--_gap);
		border-radius: var(--_radius);
	}

	.btn-sm {
		--_font: var(--btn-font, 0.875rem); /* 14 px */
		--_px: var(--btn-px, calc(12em / 14));
		--_py: var(--btn-py, calc(8em / 14));
		--_gap: var(--btn-gap, calc(8em / 14));
		--_icon: var(--btn-icon, calc(18em / 14));
		--_radius: var(--btn-radius, calc(8em / 14));
		--_optical: var(--btn-optical, calc(4em / 14));
	}

	.btn-lg {
		--_font: var(--btn-font, 1.125rem); /* 18 px */
		--_px: var(--btn-px, calc(28em / 18));
		--_py: var(--btn-py, calc(14em / 18));
		--_gap: var(--btn-gap, calc(10em / 18));
		--_icon: var(--btn-icon, calc(20em / 18));
		--_radius: var(--btn-radius, calc(10em / 18));
		--_optical: var(--btn-optical, calc(6em / 18));
	}

	.btn[data-icon-start] {
		padding-inline-start: calc(var(--_px) - var(--_optical));
	}

	.btn[data-icon-end] {
		padding-inline-end: calc(var(--_px) - var(--_optical));
	}

	.btn :global(.btn-icon) {
		width: var(--_icon);
		height: var(--_icon);
		flex-shrink: 0;
	}
</style>

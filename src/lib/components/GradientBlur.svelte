<!--
	Progressiver Blur ("Blur-Gradient") nach https://exord.de/blog/blur-gradients-mit-css

	Mehrere übereinanderliegende Ebenen mit steigendem backdrop-filter-Blur.
	Jede Ebene hat eine eigene Maske, deren Übergang leicht versetzt ist, so dass
	sich die Unschärfe von der `side`-Kante zur gegenüberliegenden Kante hin
	stufenlos abbaut. Das Element füllt seinen (positionierten) Parent aus.
-->
<script lang="ts">
	type Side = 'top' | 'bottom' | 'left' | 'right';

	interface Props {
		/** Kante, an der der Blur am stärksten ist. */
		side?: Side;
		/** Anzahl der Ebenen – mehr = weicher, aber teurer. */
		layers?: number;
		/** Maximaler Blur der stärksten Ebene in px. */
		blur?: number;
		/**
		 * Länge der Übergangszone, gemessen von der gegenüberliegenden Kante
		 * (CSS-Länge, z. B. '4rem' oder '100%'). Davor ist alles voll unscharf.
		 */
		fade?: string;
		/** Leichte Abdunklung zur Blur-Kante hin (CSS-Farbe) oder `false`. */
		tint?: string | false;
		/** Effekt ein-/ausblenden (mit Transition). */
		active?: boolean;
		class?: string;
	}

	let {
		side = 'top',
		layers = 6,
		blur = 3,
		fade = '100%',
		tint = false,
		active = true,
		class: className = ''
	}: Props = $props();

	const opposite: Record<Side, string> = {
		top: 'to bottom',
		bottom: 'to top',
		left: 'to right',
		right: 'to left'
	};

	const levels = $derived(
		Array.from({ length: layers }, (_, idx) => {
			const i = idx + 1;
			const dir = opposite[side];
			const solid = `calc(100% - ${fade} / ${layers} * ${i})`;
			const clear = `calc(100% - ${fade} / ${layers} * ${i - 1})`;
			return {
				blur: (blur / layers) * i,
				mask: `linear-gradient(${dir}, black ${solid}, transparent ${clear})`
			};
		})
	);
</script>

<div class="gradient-blur {className}" class:active aria-hidden="true">
	{#each levels as level, i (i)}
		<div
			class="layer"
			style:--gb-blur="{level.blur}px"
			style:--gb-mask={level.mask}
		></div>
	{/each}
	{#if tint}
		<div
			class="layer tint"
			style:background-image="linear-gradient({opposite[side]}, {tint}, transparent)"
		></div>
	{/if}
</div>

<style>
	.gradient-blur {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.layer {
		position: absolute;
		inset: 0;
		opacity: 0;
		visibility: hidden;
		transition:
			opacity 300ms ease,
			visibility 0s linear 300ms;
	}

	.layer:not(.tint) {
		-webkit-backdrop-filter: blur(var(--gb-blur));
		backdrop-filter: blur(var(--gb-blur));
		-webkit-mask-image: var(--gb-mask);
		mask-image: var(--gb-mask);
	}

	.active .layer {
		opacity: 1;
		visibility: visible;
		transition:
			opacity 300ms ease,
			visibility 0s;
	}

	@media (prefers-reduced-motion: reduce) {
		.layer,
		.active .layer {
			transition: none;
		}
	}
</style>

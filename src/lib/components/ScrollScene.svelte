<script lang="ts">
	import type { Snippet } from 'svelte';
	import {
		animate,
		ScrollTrigger,
		type MotionTools,
		type SceneTimeline
	} from '#lib/motion/index.ts';

	/*
	 * Scroll-Szene: eine Bühne (Stage), die per `position: sticky` stehen bleibt, während der
	 * umgebende Track durchgescrollt wird. Die Höhe des Tracks bestimmt die Scroll-Strecke.
	 *
	 *   <section>  Track, (length + 1) × 100svh hoch
	 *     <div>    Stage, 100svh, sticky – alle Kinder liegen übereinander (grid-area 1/1)
	 *
	 * Grundlage aller Animationen ist der Fortschritt von 0 bis 1 über die Sticky-Phase.
	 * Er steht auf drei Wegen bereit:
	 *   - CSS:    `--progress` auf der Stage, z. B. `translate: 0 calc((1 - var(--progress)) * 100%)`
	 *   - Svelte: `bind:progress`
	 *   - GSAP:   `timeline`-Callback; die Timeline wird über die Strecke gescrubbt,
	 *             Dauern gelten relativ zueinander. `q('…')` sucht nur innerhalb der Stage.
	 *
	 * Ebenen: Jedes direkte Kind der Stage ist eine Ebene, spätere liegen oben.
	 * Mit `z-index` lässt sich die Reihenfolge ändern.
	 *
	 * Bewegung reduzieren: Der Track schrumpft auf eine Bildschirmhöhe, `--progress` und
	 * `progress` stehen fest auf 1 (Endzustand), die Timeline läuft nicht.
	 *
	 * Scroll-Strecke pro Breakpoint: `--scene-length` per Klasse überschreiben,
	 * z. B. `class="max-md:[--scene-length:1]"`.
	 *
	 * Wichtig: Kein Vorfahre darf `overflow: hidden/auto` haben, sonst klebt die Stage nicht.
	 * `overflow: clip` ist in Ordnung.
	 */

	type Props = {
		/** Scroll-Strecke in Bildschirmhöhen (Dauer der Sticky-Phase). */
		length?: number;
		/** Fortschritt 0–1 über die Sticky-Phase. Mit `bind:progress` auslesbar. */
		progress?: number;
		/** Baut eine Timeline, die über die Strecke gescrubbt wird. */
		timeline?: SceneTimeline;
		/** `true` folgt dem Scroll direkt, eine Zahl glättet zusätzlich (Sekunden). */
		scrub?: boolean | number;
		/** Klassen für den Track. */
		class?: string;
		/** Klassen für die Stage. */
		stageClass?: string;
		children: Snippet;
	};

	let {
		length = 2,
		progress = $bindable(0),
		timeline,
		scrub = true,
		class: className = '',
		stageClass = '',
		children
	}: Props = $props();

	let stage: HTMLElement;

	// Bei „Bewegung reduzieren“ läuft `track` gar nicht erst an: Endzustand melden.
	$effect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) progress = 1;
	});

	// Neue Strecke → alle Trigger neu messen (auch die weiter unten auf der Seite).
	let measured = false;
	$effect(() => {
		void length;
		if (measured) ScrollTrigger.refresh();
		measured = true;
	});

	const track = animate((element, { gsap, ScrollTrigger }: MotionTools) => {
		const tl = timeline ? gsap.timeline({ paused: true }) : undefined;
		if (tl) timeline?.(tl, { stage, q: gsap.utils.selector(stage) });

		const set = (value: number) => {
			stage.style.setProperty('--progress', String(value));
			progress = value;
		};

		ScrollTrigger.create({
			trigger: element,
			start: 'top top',
			end: 'bottom bottom',
			animation: tl,
			scrub: tl ? scrub : false,
			onUpdate: (self) => set(self.progress),
			onRefresh: (self) => set(self.progress)
		});

		// Beim Verlassen (z. B. Wechsel zu „Bewegung reduzieren“) auf den Endzustand.
		return () => {
			stage.style.removeProperty('--progress');
			progress = 1;
		};
	});
</script>

<section
	{@attach track}
	data-scroll-scene
	style:--scene-length={length}
	class="relative h-svh motion-safe:h-[calc((var(--scene-length)+1)*100svh)] {className}"
>
	<div
		bind:this={stage}
		data-scroll-scene-stage
		class="sticky top-0 grid h-svh overflow-clip [--progress:1] *:[grid-area:1/1] motion-safe:[--progress:0] {stageClass}"
	>
		{@render children()}
	</div>
</section>

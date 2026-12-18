<script lang="ts">
	import Button from '#lib/components/Button.svelte';

	/*
	 * Hero mit simuliertem Rahmen.
	 *
	 * Die Flächen (Panels) liegen randlos über die ganze Sektion und stoßen ohne Abstand
	 * aneinander. Darüber liegt der „Rahmen“: Balken für den äußeren Rand und die Lücken
	 * zwischen den Panels sowie Eckstücke, die die runden Innenecken erzeugen. Weil der Rahmen
	 * aus eigenen Elementen besteht, lässt er sich später mit GSAP animieren – entweder über die
	 * CSS-Variablen auf der Sektion (bewegt alles stimmig mit) oder über die einzelnen
	 * Elemente ([data-frame-bar], [data-frame-corner]).
	 *
	 * Steuerung über CSS-Variablen:
	 *   --frame-top     Höhe des oberen Rands (= Header-Höhe)
	 *   --frame-x       Breite des linken und rechten Rands
	 *   --frame-bottom  Höhe des unteren Rands
	 *   --frame-gap     Breite der Lücken zwischen den Panels
	 *   --frame-radius  Radius der Innenecken
	 *   --frame-color   Farbe des Rahmens
	 */

	// Kanten der Löcher im Rahmen (relativ zur Sektion).
	const L = 'var(--frame-x)';
	const R = 'calc(100% - var(--frame-x))';
	const T = 'var(--frame-top)';
	const B = 'calc(100% - var(--frame-bottom))';
	// Vertikale Lücke mittig; horizontale Lücke mittig im Innenbereich der rechten Spalte.
	const midY = 'calc(50% + (var(--frame-top) - var(--frame-bottom)) / 2)';
	const gapL = 'calc(50% - var(--frame-gap) / 2)';
	const gapR = 'calc(50% + var(--frame-gap) / 2)';
	const gapT = `calc(${midY} - var(--frame-gap) / 2)`;
	const gapB = `calc(${midY} + var(--frame-gap) / 2)`;

	type Hole = { x1: string; y1: string; x2: string; y2: string };

	// Sichtbare Bereiche der Panels: links hoch, rechts oben, rechts unten.
	const holes: Hole[] = [
		{ x1: L, y1: T, x2: gapL, y2: B },
		{ x1: gapR, y1: T, x2: R, y2: gapT },
		{ x1: gapR, y1: gapB, x2: R, y2: B }
	];

	const r = 'var(--frame-radius)';

	// Jedes Eckstück ist ein r×r-Quadrat mit einem radialen Verlauf: innen transparent,
	// außen Rahmenfarbe. `at` ist der Mittelpunkt des Kreises im Eckstück.
	const corners = holes.flatMap(({ x1, y1, x2, y2 }) => [
		{ left: x1, top: y1, at: '100% 100%' },
		{ left: `calc(${x2} - ${r})`, top: y1, at: '0% 100%' },
		{ left: x1, top: `calc(${y2} - ${r})`, at: '100% 0%' },
		{ left: `calc(${x2} - ${r})`, top: `calc(${y2} - ${r})`, at: '0% 0%' }
	]);

	// Balken: äußerer Rand oben/unten/links/rechts sowie die beiden Lücken.
	const bars = [
		`inset: 0 0 auto 0; height: ${T};`,
		`inset: auto 0 0 0; height: var(--frame-bottom);`,
		`inset: 0 auto 0 0; width: ${L};`,
		`inset: 0 0 0 auto; width: var(--frame-x);`,
		`top: 0; bottom: 0; left: ${gapL}; width: var(--frame-gap);`,
		`left: 50%; right: 0; top: ${gapT}; height: var(--frame-gap);`
	];
</script>

<!--
	overflow-clip statt overflow-hidden: hidden macht die Sektion zum Scroll-Container, und
	mit dem globalen `overscroll-behavior: none` (app.css) bliebe das Mausrad darüber stecken.
-->
<section
	class="relative isolate h-svh overflow-clip pt-0 [--frame-bottom:--spacing(3)] [--frame-color:var(--color-surface)] [--frame-gap:--spacing(3)] [--frame-radius:var(--radius-2xl)] [--frame-top:var(--spacing-header)] [--frame-x:--spacing(3)]"
	data-hero-frame
>
	<!--
		Ebenen von unten nach oben: 1. durchgehender Verlauf, 2. Inhalt der Karten, 3. Rahmen.
		Der Verlauf liegt einmal unter allen Karten – so läuft er ohne Bruch über alle hinweg.
	-->
	<div
		class="absolute inset-0 bg-linear-to-t from-[#eef9ff] via-[#4aa8f7] via-55% to-[#0d5bea]"
		aria-hidden="true"
		data-hero-background
	></div>

	<!-- Panels: randlos, ohne Abstand, transparent – nur Inhalt. -->
	<div class="absolute inset-0">
		<div class="absolute inset-y-0 right-1/2 left-0 pt-header pr-2 pb-3 pl-3" data-hero-panel>
			<div class="flex h-full flex-1 flex-col justify-between px-16 pt-16 pb-8">
				<h1 class="text-5xl font-medium">
					Kreative Lösungen <br /> mit AI
				</h1>
				<div>
					<p>
						Resolve and understand who people are, <br /> and reveal the connections that matter.
					</p>
					<Button size="sm">Contact us</Button>
				</div>
			</div>
		</div>
		<div
			class="absolute top-0 right-0 left-1/2 pt-header pr-2 pb-3 pl-3"
			style="bottom: calc(100% - {midY});"
			data-hero-panel
		>
			<div class="flex h-full flex-1 flex-col justify-between px-16 pt-16 pb-8">
				<h2 class="text-4xl font-medium">Erfahrung</h2>
			</div>
		</div>
		<div
			class="absolute right-0 bottom-0 left-1/2 bg-neutral-950 pr-2 pb-3 pl-3"
			style="top: {midY};"
			data-hero-panel
		>
			<div class="flex h-full flex-1 flex-col justify-between px-16 pt-16 pb-8">
				<h2 class="text-4xl font-medium text-neutral-50">Projekte</h2>
			</div>
		</div>
	</div>

	<!-- Rahmen: Balken und runde Innenecken. -->
	<div class="pointer-events-none absolute inset-0" aria-hidden="true">
		{#each bars as style, i (i)}
			<div class="absolute bg-(--frame-color)" {style} data-frame-bar></div>
		{/each}
		{#each corners as c, i (i)}
			<div
				class="absolute size-(--frame-radius)"
				style="left: {c.left}; top: {c.top}; background: radial-gradient(circle at {c.at}, transparent calc({r} - 0.5px), var(--frame-color) calc({r} + 0.5px));"
				data-frame-corner
			></div>
		{/each}
	</div>
</section>

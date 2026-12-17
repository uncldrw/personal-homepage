<!--
	Demoseite für ScrollScene (nur `npm run dev`, Produktion: 404).
	Jede Szene zeigt einen der drei Wege, an den Fortschritt zu kommen:
	CSS-Variable `--progress`, GSAP-Timeline oder `bind:progress`.
-->
<script lang="ts">
	import Container from '#lib/components/Container.svelte';
	import ScrollScene from '#lib/components/ScrollScene.svelte';
	import { site } from '#lib/config/site.ts';
	import type { SceneTimeline } from '#lib/motion/index.ts';

	// 2) Stapel: Karte 0 liegt schon da, Karten 1–3 fahren nacheinander darüber.
	const cards = [
		{ title: 'Strategie', tone: 'from-sky-500 to-indigo-600' },
		{ title: 'Design', tone: 'from-amber-400 to-rose-500' },
		{ title: 'Entwicklung', tone: 'from-emerald-400 to-teal-600' },
		{ title: 'Launch', tone: 'from-fuchsia-500 to-violet-700' }
	];
	const segments = cards.length - 1;

	// 3) Timeline: Bild öffnet sich von der Karte zum Vollbild, danach erscheinen die Zeilen.
	// CSS beschreibt den Endzustand, die Timeline animiert *von* der Ausgangslage dorthin –
	// so stimmt bei „Bewegung reduzieren“ (keine Timeline) automatisch der Endzustand.
	const zoom: SceneTimeline = (tl, { q }) => {
		tl.from(q('[data-zoom]'), { clipPath: 'inset(28% 32% round 24px)', ease: 'none', duration: 1 })
			.from(q('[data-zoom-image]'), { scale: 1.3, ease: 'none', duration: 1 }, 0)
			.from(q('[data-line]'), { yPercent: 100, autoAlpha: 0, stagger: 0.25, duration: 0.5 })
			.to({}, { duration: 0.4 }); // kurz stehen lassen, bevor die Szene weiterscrollt
	};

	// 4) Schritte: Svelte-Zustand aus dem Fortschritt ableiten.
	const steps = [
		{ title: 'Kennenlernen', text: 'Wir klären Ziele, Zielgruppe und Rahmen.' },
		{ title: 'Konzept', text: 'Struktur, Inhalte und Look werden greifbar.' },
		{ title: 'Umsetzung', text: 'Design und Code entstehen in kurzen Schleifen.' },
		{ title: 'Go-live', text: 'Die Seite geht online und wird betreut.' }
	];
	let stepProgress = $state(0);
	const step = $derived(Math.min(Math.floor(stepProgress * steps.length), steps.length - 1));

	const codeOverlay = `<ScrollScene length={1}>
  <h2>Inhalt unten</h2>
  <div style="translate: 0 calc((1 - var(--progress)) * 110%)">
    Ebene oben
  </div>
</ScrollScene>`;

	const codeStack = `<!-- Karte i fährt im Abschnitt i − 1 herein -->
--p: clamp(0, var(--progress) * 3 - (i - 1), 1);
translate: 0 calc((1 - var(--p)) * 110%);`;

	const codeTimeline = `const zoom: SceneTimeline = (tl, { q }) => {
  tl.from(q('[data-zoom]'), { clipPath: 'inset(28% 32% round 24px)' })
    .from(q('[data-line]'), { yPercent: 100, autoAlpha: 0, stagger: 0.25 });
};

<ScrollScene length={3} timeline={zoom}>…</ScrollScene>`;

	const codeSteps = `let progress = $state(0);
const step = $derived(Math.floor(progress * steps.length));

<ScrollScene length={4} bind:progress>…</ScrollScene>`;
</script>

<svelte:head>
	<title>ScrollScene · {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

{#snippet intro(n: string, title: string, text: string, code: string)}
	<Container>
		<div class="grid gap-8 py-24 lg:grid-cols-2 lg:items-center">
			<div>
				<p class="font-mono text-sm text-primary-600">{n}</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
				<p class="mt-3 max-w-prose text-ink-muted">{text}</p>
			</div>
			<pre class="overflow-x-auto rounded-xl bg-ink p-5 text-sm text-surface"><code>{code}</code
				></pre>
		</div>
	</Container>
{/snippet}

<Container>
	<header class="py-24">
		<a href="/_components#scroll-scene" class="text-sm text-primary-600 hover:underline">
			← Komponenten
		</a>
		<h1 class="mt-4 text-5xl font-bold tracking-tight">ScrollScene</h1>
		<p class="mt-4 max-w-2xl text-lg text-ink-muted">
			Eine Bühne bleibt per <code>position: sticky</code> stehen, während der Track darum herum durchgescrollt
			wird. Jede Animation hängt nur am Fortschritt von 0 bis 1. Vier Beispiele, von reinem CSS bis zur
			GSAP-Choreografie.
		</p>
	</header>
</Container>

<!-- 1) Überlagern: nur CSS -->
{@render intro(
	'01 · CSS',
	'Ebene schiebt sich über den Inhalt',
	'Die obere Ebene liest --progress direkt in einer calc()-Formel. Kein JavaScript in der Ebene.',
	codeOverlay
)}
<ScrollScene length={1} stageClass="bg-surface-alt">
	<div class="grid place-items-center p-8">
		<h2 class="text-center text-6xl font-bold tracking-tight sm:text-8xl">Inhalt unten</h2>
	</div>
	<div
		class="z-10 grid place-items-center bg-linear-to-br from-amber-400 via-rose-500 to-indigo-600 p-8 text-white will-change-transform"
		style="translate: 0 calc((1 - var(--progress)) * 110%);"
	>
		<p class="text-center text-4xl font-semibold sm:text-6xl">Ebene oben</p>
	</div>
</ScrollScene>

<!-- 2) Stapel: CSS, Fortschritt in Abschnitte zerlegt -->
{@render intro(
	'02 · CSS',
	'Karten stapeln sich',
	'Der Fortschritt wird pro Karte in einen eigenen Abschnitt zerlegt. Darunterliegende Karten werden etwas kleiner, je mehr Karten auf ihnen liegen.',
	codeStack
)}
<ScrollScene length={segments} stageClass="bg-surface-alt pt-header">
	{#each cards as card, i (card.title)}
		<div
			class="m-6 grid place-items-center self-center rounded-3xl bg-linear-to-br {card.tone} p-8 text-white shadow-2xl will-change-transform sm:mx-auto sm:w-3/4"
			style="height: 70svh; --p: {i === 0
				? 1
				: `clamp(0, var(--progress) * ${segments} - ${i - 1}, 1)`}; translate: 0 calc((1 - var(--p)) * 110svh); scale: calc(1 - 0.05 * clamp(0, var(--progress) * {segments} - {i}, {segments}));"
		>
			<p class="text-5xl font-semibold sm:text-7xl">{card.title}</p>
		</div>
	{/each}
</ScrollScene>

<!-- 3) Zoom: GSAP-Timeline -->
{@render intro(
	'03 · GSAP',
	'Bild öffnet sich zum Vollbild',
	'Für mehrere Schritte nacheinander baut man eine Timeline. Sie wird über die ganze Strecke gescrubbt; Dauern gelten relativ zueinander.',
	codeTimeline
)}
<ScrollScene length={3} timeline={zoom} stageClass="bg-ink">
	<div data-zoom class="overflow-clip">
		<div
			data-zoom-image
			class="size-full bg-linear-to-br from-emerald-400 via-sky-500 to-indigo-700"
		></div>
	</div>
	<div class="z-10 grid place-items-center p-8 text-white">
		<p class="text-center text-5xl font-bold tracking-tight sm:text-7xl">
			<span class="block overflow-clip"><span data-line class="block">Vom Detail</span></span>
			<span class="block overflow-clip"><span data-line class="block">zum großen</span></span>
			<span class="block overflow-clip"><span data-line class="block">Ganzen.</span></span>
		</p>
	</div>
</ScrollScene>

<!-- 4) Schritte: bind:progress -->
{@render intro(
	'04 · Svelte',
	'Schritte durchlaufen',
	'Mit bind:progress leitet man Zustand ab – hier den aktiven Schritt. Ideal für Text, der wechselt, statt sich zu bewegen.',
	codeSteps
)}
<ScrollScene length={steps.length} bind:progress={stepProgress} stageClass="bg-surface-alt">
	<Container>
		<div class="grid h-full items-center gap-12 pt-header lg:grid-cols-2">
			<ol class="space-y-6">
				{#each steps as s, i (s.title)}
					<li
						class="border-l-4 pl-5 transition-[opacity,border-color] duration-300 {i === step
							? 'border-primary-600 opacity-100'
							: 'border-ink/10 opacity-40'}"
					>
						<p class="font-mono text-sm text-ink-muted">0{i + 1}</p>
						<p class="text-2xl font-semibold">{s.title}</p>
						<p class="text-ink-muted">{s.text}</p>
					</li>
				{/each}
			</ol>
			<div class="relative hidden aspect-square lg:block">
				{#each steps as s, i (s.title)}
					<div
						class="to-primary-800 absolute inset-0 grid place-items-center rounded-3xl bg-linear-to-br from-primary-500 text-[12rem] font-bold text-white transition-[opacity,scale] duration-500 {i ===
						step
							? 'scale-100 opacity-100'
							: 'scale-95 opacity-0'}"
						aria-hidden={i !== step}
					>
						{i + 1}
					</div>
				{/each}
			</div>
		</div>
	</Container>
	<div
		class="h-1 origin-left self-end bg-primary-600"
		style="scale: var(--progress) 1;"
		aria-hidden="true"
	></div>
</ScrollScene>

<Container>
	<div class="py-32 text-center text-ink-muted">Ende der Demo.</div>
</Container>

<script lang="ts">
	import 'lenis/dist/lenis.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import { initSmoothScroll } from '#lib/motion/smooth-scroll.ts';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import ConsentBanner from '#lib/components/consent/ConsentBanner.svelte';
	import ServiceAssets from '#lib/components/consent/ServiceAssets.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(initSmoothScroll);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a
	href="#main"
	class="sr-only z-20 rounded-md bg-primary-600 px-4 py-2 text-surface focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
>
	Zum Inhalt springen
</a>

<div class="flex min-h-screen flex-col">
	<Header />
	<main id="main" tabindex="-1" class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>

<ServiceAssets />
<ConsentBanner />

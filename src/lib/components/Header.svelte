<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/config/site.ts';
	import { Menu, ArrowUpRight } from '@lucide/svelte';
	import Container from './Container.svelte';
	let open = $state(false);
	let menuButton: HTMLButtonElement;

	// Anker-Links (/#about) gelten nie als aktive Seite.
	const isActive = (href: string) => !href.includes('#') && page.url.pathname === href;

	function closeOnEscape(e: KeyboardEvent) {
		if (e.key !== 'Escape' || !open) return;
		open = false;
		menuButton.focus();
	}
</script>

<svelte:window onkeydown={closeOnEscape} />

<header class="sticky top-0 z-10 border-primary-100 bg-transparent">
	<div class="px-2">
		<div class="flex h-18 items-center justify-between">
			<span class="px-4 text-2xl font-bold">
				<a href="/">vonjay.</a>
			</span>

			<div class="flex gap-2">
				<button
					class="flex items-center gap-1 rounded-md bg-orange-500 px-5 py-3 text-lg font-medium text-neutral-950 uppercase"
				>
					Mehr erfahren <ArrowUpRight class="size-5" />
				</button>
				<button
					class="flex items-center gap-2 rounded-md bg-orange-500 px-5 py-3 text-lg font-medium text-neutral-950 uppercase"
				>
					Menü<Menu class="size-5" />
				</button>
			</div>
		</div>
	</div>
</header>
